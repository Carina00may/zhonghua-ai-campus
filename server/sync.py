"""Durable Feishu outbox. enqueue() participates in the caller's transaction."""
import argparse
import contextlib
import hashlib
import http.client
import json
import logging
import os
import sqlite3
import sys
import time
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener

BJ = timezone(timedelta(hours=8))
FOLLOW = {"status": "跟进状态", "teacher": "负责老师", "contact_at": "联系时间",
          "confirmed_at": "确认参访时间", "notes": "跟进备注"}
STATUSES = ("待联系", "已联系", "已确认", "已参观", "待确认", "已确认参访", "已完成参访", "已取消", "无法联系")
FIELD_TYPES = {"预约编号": 1, "学生姓名": 1, "联系电话": 1, "参访人数": 2,
               "意向参访日期": 1, "意向参访时间": 1, "提交时间": 1,
               **{label: (3 if key == "status" else 1) for key, label in FOLLOW.items()}, "最后更新时间": 1}
# Existing installations retain their column names. New tables use nine columns.
NEW_COLUMNS = {"预约编号":"预约编号", "学生姓名":"学生姓名", "联系电话":"联系电话", "参访人数":"参访人数",
               "意向参访日期":"意向参访日期", "意向参访时间":"意向参访时间", "提交时间":"实际提交时间",
               "跟进状态":"联系状态", "跟进备注":"老师备注"}
MESSAGE_KINDS = ("notice", "near", "overdue")
SCHEMA = """
CREATE TABLE IF NOT EXISTS sync_jobs(
    seq INTEGER PRIMARY KEY AUTOINCREMENT, rid TEXT NOT NULL, kind TEXT NOT NULL,
    state TEXT NOT NULL DEFAULT 'pending', due INTEGER NOT NULL DEFAULT 0,
    attempts INTEGER NOT NULL DEFAULT 0, error TEXT NOT NULL DEFAULT '',
    uuid TEXT NOT NULL, uncertain INTEGER NOT NULL DEFAULT 0, chat TEXT NOT NULL DEFAULT '');
CREATE INDEX IF NOT EXISTS sync_due ON sync_jobs(state, due, seq);
CREATE INDEX IF NOT EXISTS sync_record ON sync_jobs(rid,kind);
CREATE UNIQUE INDEX IF NOT EXISTS sync_once ON sync_jobs(rid, kind)
 WHERE kind IN ('notice','near','overdue','delete');
CREATE TABLE IF NOT EXISTS sync_links(
 rid TEXT PRIMARY KEY, token TEXT NOT NULL, record_id TEXT, checked INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS sync_target(fingerprint TEXT PRIMARY KEY);
"""


def init(db):
    db.executescript(SCHEMA)


def add_job(db, rid, kind):
    db.execute("INSERT OR IGNORE INTO sync_jobs(rid,kind,uuid) VALUES (?,?,?)",
               (rid, kind, str(uuid.uuid4())))


def enqueue(db, rid, kind):
    if kind == "delete":
        db.execute("DELETE FROM sync_jobs WHERE rid=? AND kind!='delete'", (rid,))
        # The worker creates a durable link (and token) before the first HTTP write.
        if db.execute("SELECT 1 FROM sync_links WHERE rid=?", (rid,)).fetchone():
            add_job(db, rid, "delete")
        return
    if kind not in ("create", "correct"):
        raise ValueError("未知的同步操作")
    add_job(db, rid, kind)
    db.execute("UPDATE reservations SET sheet_state='pending' WHERE id=?", (rid,))
    if kind == "create":
        if setting(db, "notifications_enabled", False) is True:
            add_job(db, rid, "notice")
        else:
            db.execute("UPDATE reservations SET notify_state='disabled' WHERE id=?", (rid,))


def setting(db, key, default):
    row = db.execute("SELECT value FROM settings WHERE key=?", (key,)).fetchone()
    return json.loads(row[0]) if row else default


@contextlib.contextmanager
def transaction(db):
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise


class SyncError(Exception):
    """Safe for logs. Never attach response text, identifiers or secrets."""
    def __init__(self, category, ambiguous=False):
        super().__init__(category)
        self.ambiguous = ambiguous


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class Feishu:
    origin = "https://open.feishu.cn/open-apis"

    def __init__(self, app_id, secret, base, table):
        self.app_id = app_id
        self.secret = secret
        self.base = quote(base, safe="")
        self.tables_path = f"/bitable/v1/apps/{self.base}/tables"
        self.table_path = f"{self.tables_path}/{quote(table, safe='')}"
        self.path = self.table_path + "/records"
        self.fingerprint = hashlib.sha256(json.dumps([app_id, base, table]).encode()).hexdigest()
        self.opener = build_opener(ProxyHandler({}), NoRedirect())
        self.columns = NEW_COLUMNS
        self.token = ""
        self.token_until = 0

    def request(self, method, path, payload=None, auth=True):
        headers = {"Content-Type": "application/json"}
        if auth:
            if time.monotonic() >= self.token_until:
                result = self.request("POST", "/auth/v3/tenant_access_token/internal",
                                      {"app_id": self.app_id, "app_secret": self.secret}, False)
                self.token = result["tenant_access_token"]
                self.token_until = time.monotonic() + max(0, result["expire"] - 90)
            headers["Authorization"] = "Bearer " + self.token
        body = None if payload is None else json.dumps(payload, ensure_ascii=False).encode()
        request = Request(self.origin + path, data=body, headers=headers, method=method)
        try:
            with self.opener.open(request, timeout=12) as res:
                result = json.loads(res.read(4 * 1024 * 1024))
        except HTTPError as exc:
            if exc.code == 401:
                self.token_until = 0
            raise SyncError(f"http_{exc.code}", exc.code >= 500) from None
        except (URLError, OSError, http.client.HTTPException, ValueError) as exc:
            raise SyncError("transport_or_invalid_response", True) from None
        if not isinstance(result, dict) or type(result.get("code")) != int:
            raise SyncError("unexpected_response", True)
        if result["code"] != 0:
            self.token_until = 0
            raise SyncError(f"api_{result['code']}")
        return result

    def check_private(self):
        result = self.request("GET", "/drive/v2/permissions/" + self.base + "/public?type=bitable")
        sharing = result["data"]["permission_public"]
        if sharing.get("link_share_entity") != "closed" or sharing.get("external_access_entity") != "closed":
            raise SyncError("sharing_must_be_closed")

    def pages(self, path):
        token = ""
        while True:
            query = "?page_size=100" + ("&page_token=" + quote(token, safe="") if token else "")
            data = self.request("GET", path + query)["data"]
            yield from data.get("items", [])
            if not data.get("has_more"):
                break
            token = data["page_token"]

    def create_table(self):
        self.check_private()
        name = "上海中华职业技术学院校园参访登记表"
        existing = [r for r in self.pages(self.tables_path) if r["name"] in (name, "校园参访预约登记")]
        if existing:
            if len(existing) != 1:
                raise SyncError("duplicate_table_name")
            return existing[0]["table_id"]
        fields = [{"field_name": label, "type": FIELD_TYPES[key]} for key, label in NEW_COLUMNS.items()]
        for field in fields:
            if field["field_name"] == "联系状态":
                field["property"] = {"options": [{"name": value} for value in ("待联系","已联系","已确认","已参观","已取消")]}
        body = {"table": {"name": name, "default_view_name": "全部申请", "fields": fields}}
        return self.request("POST", self.tables_path, body)["data"]["table_id"]

    def check_schema(self):
        fields = {field["field_name"]: field["type"] for field in self.pages(self.table_path + "/fields")}
        self.columns = NEW_COLUMNS if "联系状态" in fields else {key:key for key in FIELD_TYPES}
        for key, label in self.columns.items():
            kind = FIELD_TYPES[key]
            allowed = (1, 3) if key == "跟进状态" else (kind,)
            if fields.get(label) not in allowed:
                raise SyncError("missing_or_wrong_field_" + label)

    def search(self, rid):
        query = {"field_names": ["预约编号"], "filter": {"conjunction": "and",
                 "conditions": [{"field_name": "预约编号", "operator": "is", "value": [rid]}]}}
        data = self.request("POST", self.path + "/search?page_size=2", query)["data"]
        rows = data.get("items", [])
        if data.get("has_more") or len(rows) > 1:
            raise SyncError("duplicate_sheet_identifier")
        if rows and cell(rows[0]["fields"].get("预约编号")) != rid:
            raise SyncError("mismatched_sheet_identifier")
        return rows[0]["record_id"] if rows else None

    def outbound(self, fields):
        return {self.columns[k]:v for k,v in fields.items() if k in self.columns}

    def create(self, token, fields):
        data = self.request("POST", self.path + "?client_token=" + token, {"fields": self.outbound(fields)})
        return data["data"]["record"]["record_id"]

    def update(self, remote, fields):
        self.request("PUT", self.path + "/" + quote(remote, safe=""), {"fields": self.outbound(fields)})

    def read(self, remote):
        data = self.request("GET", self.path + "/" + quote(remote, safe=""))
        fields = data["data"]["record"]["fields"]
        return {k:fields[v] for k,v in self.columns.items() if v in fields}

    def delete(self, remote):
        try:
            self.request("DELETE", self.path + "/" + quote(remote, safe=""))
        except SyncError as exc:
            if str(exc) != "api_1254043":
                raise

    def send(self, chat, token, text):
        body = {"receive_id": chat, "uuid": token, "msg_type": "text",
                "content": json.dumps({"text": text}, ensure_ascii=False)}
        result = self.request("POST", "/im/v1/messages?receive_id_type=chat_id", body)
        if not result.get("data", {}).get("message_id"):
            raise SyncError("missing_message_receipt", True)


def cell(value):
    if value is None:
        return ""
    if isinstance(value, str):
        return value
    if isinstance(value, list) and all(isinstance(x, dict) and isinstance(x.get("text"), str) for x in value):
        return "".join(x["text"] for x in value)
    raise SyncError("invalid_sheet_field_type")


def date_text(epoch):
    return datetime.fromtimestamp(epoch, BJ).strftime("%Y-%m-%d %H:%M:%S")


def sheet_fields(row):
    return {"预约编号": row["id"], "学生姓名": row["name"], "联系电话": row["phone"],
            "参访人数": row["party"], "意向参访日期": row["visit_date"],
            "意向参访时间": row["slot"], "提交时间": date_text(row["submitted_at"]),
            "最后更新时间": date_text(row["updated_at"])}


def follow_fields(row):
    return {label: row[key] or None for key, label in FOLLOW.items()}


class Worker:
    def __init__(self, db, api, admin_url, owner="admin", clock=time.time, allow_messages=True):
        if owner not in ("admin", "sheet"):
            raise ValueError("FEISHU_FOLLOWUP_OWNER 应为 admin 或 sheet")
        parsed = urlsplit(admin_url)
        if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password or parsed.query or parsed.fragment:
            raise ValueError("登记表入口须为不含账号、查询参数或片段的 HTTPS 地址")
        self.db = db
        self.api = api
        self.owner = owner
        self.admin_url = admin_url
        self.clock = clock
        self.allow_messages = allow_messages
        db.row_factory = sqlite3.Row
        with transaction(db):
            existing = db.execute("SELECT fingerprint FROM sync_target").fetchone()
            if existing and existing[0] != api.fingerprint:
                raise SyncError("destination_changed_review_required")
            db.execute("INSERT OR IGNORE INTO sync_target VALUES (?)", (api.fingerprint,))

    def now(self):
        return int(self.clock())

    def row(self, rid):
        return self.db.execute("SELECT * FROM reservations WHERE id=?", (rid,)).fetchone()

    def upsert(self, job):
        db = self.db
        rid = job["rid"]
        with transaction(db):
            row = self.row(rid)
            if not row:
                return
            db.execute("INSERT OR IGNORE INTO sync_links(rid,token) VALUES (?,?)", (rid, str(uuid.uuid4())))
            link = db.execute("SELECT * FROM sync_links WHERE rid=?", (rid,)).fetchone()
        self.api.check_private()
        remote = self.api.search(rid)
        if link["record_id"] and remote != link["record_id"]:
            raise SyncError("sheet_identifier_changed")
        fields = sheet_fields(row)
        if self.owner == "admin" or not remote:
            fields.update(follow_fields(row))
        if remote:
            self.api.update(remote, fields)
        else:
            remote = self.api.create(link["token"], fields)
        with transaction(db):
            db.execute("UPDATE sync_links SET record_id=? WHERE rid=?", (remote, rid))
            newer = db.execute("SELECT 1 FROM sync_jobs WHERE rid=? AND seq>? AND kind='correct' AND state='pending'",
                               (rid, job["seq"])).fetchone()
            if not newer:
                db.execute("UPDATE reservations SET sheet_state='synced' WHERE id=?", (rid,))

    def erase(self, rid):
        link = self.db.execute("SELECT record_id FROM sync_links WHERE rid=?", (rid,)).fetchone()
        if link:
            remote = link[0] or self.api.search(rid)
            if remote:
                self.api.delete(remote)
        with transaction(self.db):
            self.db.execute("DELETE FROM sync_links WHERE rid=?", (rid,))
            self.db.execute("DELETE FROM sync_jobs WHERE rid=?", (rid,))

    def pull(self, rid, remote):
        db = self.db
        self.api.check_private()
        fields = self.api.read(remote)
        if cell(fields.get("预约编号")) != rid:
            raise SyncError("sheet_identifier_changed")
        incoming = {key: cell(fields.get(label)).strip() for key, label in FOLLOW.items()}
        if incoming["status"] not in STATUSES or len(incoming["notes"]) > 1000:
            raise SyncError("invalid_followup_value")
        for key in ("contact_at", "confirmed_at"):
            if incoming[key]:
                try:
                    local = datetime.fromisoformat(incoming[key])
                    if local.tzinfo or len(incoming[key]) < 16:
                        raise ValueError
                    incoming[key] = local.isoformat(timespec="minutes")
                except ValueError:
                    raise SyncError("invalid_beijing_datetime") from None
        with transaction(db):
            row = self.row(rid)
            if not row:
                return
            if incoming["teacher"] and incoming["teacher"] != row["teacher"]:
                valid = db.execute("SELECT 1 FROM accounts WHERE username=? AND active=1 AND role IN ('teacher','admin')",
                                   (incoming["teacher"],)).fetchone()
                if not valid:
                    raise SyncError("unknown_assignee")
            changed = any(incoming[k] != (row[k] or "") for k in FOLLOW)
            if changed:
                db.execute("""UPDATE reservations SET status=?,teacher=?,contact_at=?,confirmed_at=?,notes=?,
                              updated_at=?,revision=revision+1 WHERE id=?""",
                           tuple(incoming.values()) + (self.now(), rid))
                db.execute("INSERT INTO audit VALUES (?,?,?,?)", (self.now(), "feishu", "followup imported", rid))
                # Project the change timestamp only. Sheet-owned columns stay untouched.
                enqueue(db, rid, "correct")
            db.execute("UPDATE sync_links SET checked=? WHERE rid=?", (self.now(), rid))

    def schedule(self):
        db = self.db
        if not self.allow_messages or setting(db, "notifications_enabled", False) is not True:
            return
        sla = int(setting(db, "sla_hours", 0))
        if sla <= 0:
            return
        if not setting(db, "reminder_chat_id", ""):
            return
        lead = max(0, min(sla, int(setting(db, "reminder_hours", 2))))
        now = self.now()
        due = db.execute("""SELECT r.id,r.submitted_at FROM reservations r WHERE status='待联系' AND contact_at=''
                            AND submitted_at<=? AND NOT EXISTS(SELECT 1 FROM sync_jobs j WHERE j.rid=r.id
                            AND j.kind=CASE WHEN r.submitted_at<=? THEN 'overdue' ELSE 'near' END)""",
                         (now - (sla-lead)*3600, now - sla*3600)).fetchall()
        with transaction(db):
            for row in due:
                kind = "overdue" if now - row["submitted_at"] >= sla*3600 else "near"
                add_job(db, row["id"], kind)

    def message(self, job):
        db = self.db
        rid, kind = job["rid"], job["kind"]
        if not self.allow_messages or setting(db, "notifications_enabled", False) is not True:
            if kind == "notice":
                db.execute("UPDATE reservations SET notify_state='disabled' WHERE id=?", (rid,))
            return
        if kind != "notice" and self.owner == "sheet":
            remote = db.execute("SELECT record_id FROM sync_links WHERE rid=?", (rid,)).fetchone()
            if not remote or not remote[0]:
                raise SyncError("waiting_for_sheet")
            self.pull(rid, remote[0])
        row = self.row(rid)
        if not row:
            return
        if kind == "notice" and row["sheet_state"] != "synced":
            raise SyncError("waiting_for_sheet")
        if kind != "notice":
            sla = int(setting(db, "sla_hours", 0))
            lead = max(0, min(sla, int(setting(db, "reminder_hours", 2))))
            age = self.now() - row["submitted_at"]
            if not sla or row["status"] != "待联系" or row["contact_at"]:
                return
            if kind == "near" and age >= sla*3600:
                return
            threshold = (sla-lead if kind == "near" else sla)*3600
            if age < threshold:
                db.execute("UPDATE sync_jobs SET due=? WHERE seq=?", (row["submitted_at"] + threshold, job["seq"]))
                return "rescheduled"
        key = "notification_chat_id" if kind == "notice" else "reminder_chat_id"
        chat = setting(db, key, "")
        if not chat or not isinstance(chat, str):
            raise SyncError("missing_authorized_chat")
        if job["chat"] and job["chat"] != chat:
            raise SyncError("recipient_changed_review_required")
        if job["uncertain"] and self.now() - job["uncertain"] >= 50*60:
            # Provider de-duplication is time-limited. An operator checks the chat receipt.
            raise SyncError("delivery_unknown_review_required")
        title = {"notice": "新的中华学院校园参访申请", "near": "校园参访临近联系时限", "overdue": "校园参访已超过联系时限"}[kind]
        text = (f"【{title}】\n预约编号：{rid}\n参访人数：{row['party']}人\n"
                f"意向参访：{row['visit_date']} {row['slot']}\n提交时间：{date_text(row['submitted_at'])}\n"
                f"请进入私密参访登记表查看详细信息并联系学生。\n{self.admin_url}")
        db.execute("UPDATE sync_jobs SET chat=?,uncertain=? WHERE seq=?", (chat, job["uncertain"] or self.now(), job["seq"]))
        try:
            self.api.check_private()
            self.api.send(chat, job["uuid"], text)
        except SyncError as exc:
            if not exc.ambiguous and not job["uncertain"]:
                db.execute("UPDATE sync_jobs SET uncertain=0,chat='' WHERE seq=?", (job["seq"],))
            raise
        if kind == "notice":
            db.execute("UPDATE reservations SET notify_state='sent' WHERE id=?", (rid,))

    def tick(self, limit=32):
        db = self.db
        self.schedule()
        jobs = db.execute("""SELECT * FROM sync_jobs WHERE state='pending' AND due<=?
                             ORDER BY seq LIMIT ?""", (self.now(), limit)).fetchall()
        for job in jobs:
            rid, kind = job["rid"], job["kind"]
            try:
                if kind == "delete":
                    self.erase(rid)
                elif kind in MESSAGE_KINDS:
                    if self.message(job) == "rescheduled":
                        continue
                else:
                    self.upsert(job)
                db.execute("UPDATE sync_jobs SET state='done',error='' WHERE seq=?", (job["seq"],))
            except (SyncError, KeyError, TypeError) as exc:
                code = str(exc) if isinstance(exc, SyncError) else "unexpected_response"
                delay = min(900, 5 * 2 ** min(job["attempts"], 8))
                state = "review" if code.endswith("review_required") else "pending"
                with transaction(db):
                    db.execute("UPDATE sync_jobs SET attempts=attempts+1,error=?,due=?,state=? WHERE seq=?",
                               (code, self.now()+delay, state, job["seq"]))
                    if kind in ("correct", "create", "notice"):
                        col = "notify_state" if kind == "notice" else "sheet_state"
                        db.execute(f"UPDATE reservations SET {col}='failed' WHERE id=?", (rid,))
                logging.warning("sync job=%s kind=%s code=%s", job["seq"], kind, code)
        if self.owner == "sheet":
            links = db.execute("""SELECT l.* FROM sync_links l JOIN reservations r ON r.id=l.rid
                                  WHERE l.record_id IS NOT NULL AND l.checked<=?
                                  ORDER BY l.checked LIMIT 8""", (self.now()-60,)).fetchall()
            for link in links:
                try:
                    self.pull(link["rid"], link["record_id"])
                    db.execute("""UPDATE reservations SET sheet_state='synced' WHERE id=? AND NOT EXISTS
                                  (SELECT 1 FROM sync_jobs WHERE rid=? AND kind IN ('create','correct') AND state='pending')""",
                               (link["rid"],link["rid"]))
                except (SyncError, KeyError, TypeError) as exc:
                    code = str(exc) if isinstance(exc, SyncError) else "unexpected_response"
                    logging.warning("sync followup code=%s", code)
                    with transaction(db):
                        db.execute("UPDATE sync_links SET checked=? WHERE rid=?", (self.now(), link["rid"]))
                        db.execute("UPDATE reservations SET sheet_state='failed' WHERE id=?", (link["rid"],))
        return len(jobs)


def main():
    parser = argparse.ArgumentParser(description="校园参访私密表格和通知队列")
    parser.add_argument("--db", type=Path)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--once", action="store_true")
    group.add_argument("--check", action="store_true", help="只读核验分享设置与字段")
    group.add_argument("--create-table", action="store_true", help="在已授权私密 Base 下建立空登记表")
    args = parser.parse_args()
    table_url_var = "FEISHU_PRIVATE_TABLE_URL" if os.getenv("FEISHU_PRIVATE_TABLE_URL") or not os.getenv("ADMISSIONS_ADMIN_URL") else "ADMISSIONS_ADMIN_URL"
    names = ("FEISHU_APP_ID", "FEISHU_APP_SECRET", "FEISHU_BASE_TOKEN", "FEISHU_TABLE_ID", table_url_var)
    required = names[:3] if args.create_table else names[:4] if args.check else names
    missing = [name for name in required if not os.getenv(name)]
    if missing:
        parser.error("缺少服务端配置 " + ", ".join(missing))
    api = Feishu(*(os.getenv(k, "") for k in names[:4]))
    if args.create_table:
        print("FEISHU_TABLE_ID=" + api.create_table())
        return
    if args.check:
        api.check_private()
        api.check_schema()
        print("已核验飞书分享设置和字段类型，还需校方核验授权人员名单与匿名访问结果")
        return
    if not args.db or not args.db.is_file():
        parser.error("请先初始化服务端私有数据库")
    # The app can keep committing while HTTP requests are in flight. A single consumer
    # per database serializes remote writes and remote erasure across process restarts.
    import fcntl
    os.umask(0o077)
    db_path = args.db.resolve()
    with open(str(db_path) + ".sync.lock", "a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            parser.error("此数据库已有一个同步进程")
        db = sqlite3.connect(db_path, timeout=15, isolation_level=None)
        try:
            environment = os.getenv("CAMPUS_ENV", "review")
            if environment not in ("test", "production") or setting(db, "_environment", "") != environment:
                parser.error("同步进程与数据库须使用一致的 test 或 production 环境")
            if environment == "production" and not all(
                    os.getenv(key) == "1" for key in ("SCHOOL_PRIVACY_APPROVED", "PRIVATE_TABLE_VERIFIED", "OPERATIONS_VERIFIED")):
                parser.error("请完成校方隐私、表格权限及运维核验")
            api.check_private()
            api.check_schema()
            init(db)
            allow_messages = environment == "test" or os.getenv("ADMISSIONS_NOTIFICATION_ENABLED") == "1"
            worker = Worker(db, api, os.environ[names[-1]], os.getenv("FEISHU_FOLLOWUP_OWNER") or "sheet",
                            allow_messages=allow_messages)
            while True:
                count = worker.tick()
                if args.once:
                    break
                time.sleep(0.5 if count >= 32 else 3)
        finally:
            db.close()


if __name__ == "__main__":
    try:
        main()
    except (SyncError, ValueError) as error:
        sys.exit(str(error))
