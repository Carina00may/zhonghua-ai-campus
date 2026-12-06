"""Integration tests using a loopback Open API stand-in and a disposable application DB."""
import json
import tempfile
import threading
import unittest
import uuid
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

import store
import sync


class FakeOpenAPI(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def respond(self, data=None, code=0):
        body = json.dumps({"code": code, "data": data or {}}).encode()
        self.send_response(200)
        self.end_headers()
        self.wfile.write(body)

    def handle_request(self):
        api = self.server
        url = urlsplit(self.path)
        path = url.path
        body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        if path.endswith("/tenant_access_token/internal"):
            if body != {"app_id": "test", "app_secret": "fictional"}:
                return self.respond(code=999)
            self.send_response(200)
            self.end_headers()
            self.wfile.write(b'{"code":0,"tenant_access_token":"local-only","expire":7200}')
            return
        if self.headers.get("Authorization") != "Bearer local-only":
            return self.respond(code=999)
        if path.endswith("/public"):
            return self.respond({"permission_public": {"link_share_entity": api.share, "external_access_entity": "closed"}})
        if path.endswith("/tables"):
            if self.command == "POST":
                api.tables.append(dict(body["table"], table_id="local-table"))
                return self.respond({"table_id": "local-table"})
            return self.respond({"items": api.tables, "has_more": False})
        if path.endswith("/fields"):
            return self.respond({"items": api.tables[0]["fields"], "has_more": False})
        if path.endswith("/search"):
            key = body["filter"]["conditions"][0]["value"][0]
            rows = [{"record_id": k, "fields": {"预约编号": [{"text": key}]}} for k,v in api.rows.items() if v["预约编号"] == key]
            return self.respond({"items": rows, "has_more": False})
        if path.endswith("/records"):
            token = parse_qs(url.query)["client_token"][0]
            assert uuid.UUID(token).version == 4
            if "create" in api.fail:
                return self.respond(code=1254290)
            if token not in api.tokens:
                key = "record" + str(len(api.tokens))
                api.rows[key] = body["fields"]
                api.tokens[token] = key
            if "create" in api.lost:
                api.lost.remove("create")
                return  # The remote committed. The client never received a receipt.
            return self.respond({"record": {"record_id": api.tokens[token]}})
        if "/records/" in path:
            key = path.rsplit("/", 1)[-1]
            if key not in api.rows:
                return self.respond(code=1254043)
            if self.command == "DELETE":
                if "delete" in api.fail:
                    return self.respond(code=1254290)
                del api.rows[key]
                return self.respond({"deleted": True})
            if self.command == "GET":
                fields = {name: [{"text": value}] if isinstance(value, str) and name!="跟进状态" else value
                          for name,value in api.rows[key].items() if value}
                return self.respond({"record": {"record_id": key, "fields": fields}})
            api.rows[key].update(body["fields"])
            return self.respond({"record": {"record_id": key}})
        if path.endswith("/messages"):
            if "message" in api.fail:
                return self.respond(code=230001)
            api.inbox.setdefault(body["uuid"], (body["receive_id"], json.loads(body["content"])["text"]))
            if "message" in api.lost:
                api.lost.remove("message")
                return
            return self.respond({"message_id": "mock-receipt"})
        self.send_error(404)

    do_GET = do_POST = do_PUT = do_DELETE = handle_request


class WorkerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.http = HTTPServer(("127.0.0.1", 0), FakeOpenAPI)
        cls.thread = threading.Thread(target=cls.http.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.http.shutdown()
        cls.http.server_close()
        cls.thread.join()

    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name) / "test.sqlite3"
        store.initialize(self.path)
        self.db = store.connect(self.path)
        self.addCleanup(lambda: self.db.close())
        self.http.rows, self.http.tokens, self.http.inbox, self.http.tables = {}, {}, {}, []
        self.http.share, self.http.fail, self.http.lost = "closed", set(), set()
        self.api = sync.Feishu("test", "fictional", "local-base", "local-table")
        self.api.columns = {key:key for key in sync.FIELD_TYPES}  # Phase 13 schema fixture
        self.api.origin = "http://127.0.0.1:" + str(self.http.server_port)
        self.now = 1893456000
        self.worker = self.make_worker()
        store.save_settings(self.db, dict(notifications_enabled=True, sla_hours=24, reminder_hours=2,
                                         notification_chat_id="mock-inbox", reminder_chat_id="mock-reminders"))

    def make_worker(self, owner="admin"):
        return sync.Worker(self.db, self.api, "https://example.invalid/admin", owner, clock=lambda: self.now)

    def create(self):
        with store.transaction(self.db):
            self.db.execute("""INSERT INTO reservations(id,name,phone,party,visit_date,slot,submitted_at,
                         privacy_version,consent_at,age_confirmed,policy_snapshot,request_key,fingerprint,status,updated_at,
                         delete_after) VALUES('TEST-01','虚构测试学生','00000000000',2,'2030-01-08','上午',?,
                         'TEST',?,1,'{}','local-key','local-hash','待联系',?,?)""",
                            (self.now,self.now,self.now,self.now+86400*10))
            sync.enqueue(self.db, "TEST-01", "create")

    def state(self):
        return dict(self.worker.row("TEST-01"))

    def test_submit_sync_notify_correct_delete(self):
        self.create()
        self.worker.tick()
        self.assertEqual((self.state()["sheet_state"],self.state()["notify_state"]), ("synced","sent"))
        self.assertEqual(self.http.rows["record0"]["学生姓名"], "虚构测试学生")
        chat, msg = next(iter(self.http.inbox.values()))
        self.assertEqual(chat, "mock-inbox")
        self.assertIn("https://example.invalid/admin", msg)
        self.assertNotIn("虚构测试学生", msg)
        self.assertNotIn("00000000000", msg)
        with store.transaction(self.db):
            self.db.execute("UPDATE reservations SET name='虚构更正',status='已联系'")
            sync.enqueue(self.db, "TEST-01", "correct")
        self.worker.tick()
        self.assertEqual(self.http.rows["record0"]["学生姓名"], "虚构更正")
        self.assertEqual(self.http.rows["record0"]["跟进状态"], "已联系")
        with store.transaction(self.db):
            store.erase(self.db,"TEST-01")
        self.http.fail.add("delete")
        self.worker.tick()
        self.assertIsNone(self.worker.row("TEST-01"))
        self.assertEqual(len(self.http.rows),1)
        self.http.fail.clear()
        self.now += 10
        self.worker.tick()
        self.assertEqual(self.http.rows,{})
        self.assertEqual(self.db.execute("SELECT count(*) FROM sync_jobs").fetchone()[0],0)

    def test_failures_restart_and_uncertain_deduplication(self):
        self.http.fail.update(["create","message"])
        self.create()
        self.worker.tick()
        self.assertEqual((self.state()["sheet_state"],self.state()["notify_state"]), ("failed","failed"))
        self.db.close()
        self.db = store.connect(self.path)
        self.worker = self.make_worker()
        self.http.fail.clear()
        self.http.lost.update(["create","message"])
        self.now += 10
        self.worker.tick()
        self.assertEqual((len(self.http.rows),len(self.http.inbox)), (1,0))
        self.now += 15
        self.worker.tick()
        self.now += 30
        self.worker.tick()
        self.assertEqual((self.state()["sheet_state"],self.state()["notify_state"]), ("synced","sent"))
        self.assertEqual((len(self.http.rows),len(self.http.inbox)), (1,1))

    def test_ambiguous_delivery_past_dedup_window(self):
        self.http.lost.add("message")
        self.create()
        self.worker.tick()
        self.now += 3601
        self.worker.tick()
        self.assertEqual(self.db.execute("SELECT state FROM sync_jobs WHERE kind='notice'").fetchone()[0], "review")
        self.assertEqual(len(self.http.inbox),1)

    def test_delete_after_remote_commit_before_receipt(self):
        self.http.lost.add("create")
        self.create()
        self.worker.tick()
        self.assertIsNone(self.db.execute("SELECT record_id FROM sync_links").fetchone()[0])
        with store.transaction(self.db):
            store.erase(self.db, "TEST-01")
        self.worker.tick()
        self.assertEqual(self.http.rows,{})

    def test_sheet_owner_import_no_echo_and_invalid_assignment(self):
        self.worker = self.make_worker("sheet")
        self.create()
        self.worker.tick()
        self.http.rows["record0"].update({"跟进状态":"已联系","负责老师":"demo","跟进备注":"电话已联系",
                                        "联系时间":"2030-01-02 12:30"})
        self.now += 61
        self.worker.tick()
        self.assertEqual(self.state()["status"], "待联系")
        self.assertEqual(self.state()["sheet_state"], "failed")
        self.db.execute("INSERT INTO accounts VALUES ('demo','teacher','unused',1)")
        self.now += 61
        self.worker.tick()
        self.assertEqual(self.state()["contact_at"], "2030-01-02T12:30")
        self.assertEqual(self.state()["teacher"], "demo")
        self.assertEqual(self.state()["revision"], 2)
        self.http.rows["record0"]["跟进备注"] = "另一次编辑"
        self.worker.tick()
        self.assertEqual(self.http.rows["record0"]["跟进备注"], "另一次编辑")
        self.now += 61
        self.worker.tick()
        self.assertEqual(self.state()["notes"], "另一次编辑")

    def test_due_reminders_and_cancellation(self):
        self.create()
        self.worker.tick()
        self.now += 22*3600
        self.worker.tick()
        self.worker.tick()
        self.assertEqual(len(self.http.inbox),2)
        self.now += 2*3600
        self.worker.tick()
        self.worker.tick()
        self.assertEqual(len(self.http.inbox),3)
        self.assertEqual(sum(v[0]=="mock-reminders" for v in self.http.inbox.values()),2)

    def test_sheet_cancel_while_reminder_pending(self):
        self.worker = self.make_worker("sheet")
        self.create()
        self.worker.tick()
        self.http.rows["record0"]["跟进状态"] = "已取消"
        self.now += 24*3600
        self.worker.tick()
        self.assertEqual(self.state()["status"],"已取消")
        self.assertEqual(len(self.http.inbox),1)

    def test_privacy_gate_and_unsent_when_disabled(self):
        self.http.share = "tenant_readable"
        store.save_settings(self.db,{"notifications_enabled":False})
        self.create()
        self.worker.tick()
        self.assertEqual(self.http.rows,{})
        self.assertEqual(self.state()["sheet_state"], "failed")
        self.assertEqual(self.state()["notify_state"], "disabled")
        self.assertEqual(self.http.inbox,{})

    def test_provision_empty_private_table_and_check_schema(self):
        self.http.share = "anyone_readable"
        with self.assertRaisesRegex(sync.SyncError, "sharing_must_be_closed"):
            self.api.create_table()
        self.assertEqual(self.http.tables, [])
        self.http.share = "closed"
        self.assertEqual(self.api.create_table(), "local-table")
        self.assertEqual(self.api.create_table(), "local-table")
        self.assertEqual(len(self.http.tables), 1)
        self.api.check_schema()
        self.http.tables[0]["fields"][2]["type"] = 2
        with self.assertRaisesRegex(sync.SyncError, "missing_or_wrong_field"):
            self.api.check_schema()
        self.assertEqual(self.http.rows, {})

    def test_free_form_to_private_table_and_notice(self):
        from app import create_app
        import uuid
        self.now = store.now()
        origin = 'http://127.0.0.1:59524'
        self.api.create_table()
        self.api.check_schema()
        store.save_settings(self.db, dict(reservation_enabled=True, processor='测试方', contact='演练渠道',
            recipients='虚构老师', privacy_version='test14', retention_days=1))
        client = create_app(self.path, 'test', origin).test_client()
        form = dict(name='Fictional Student', phone='+1 (202) 555-0148', party=8,
            visit_date=store.today(), slot='22:37', consent=True, age_confirmed=True,
            privacy_version='test14', request_key=uuid.uuid4().hex, token=client.get('/api/challenge').json['token'])
        headers = {'Origin':origin}
        first = client.post('/api/visits',json=form,headers=headers)
        self.assertEqual(first.status_code,201)
        self.assertEqual(client.post('/api/visits',json=form,headers=headers).json['id'],first.json['id'])
        self.worker = self.make_worker('sheet')
        self.worker.tick()
        self.worker.tick()
        self.assertEqual(len(self.http.rows),1)
        row = self.http.rows['record0']
        self.assertEqual(set(row),set(sync.NEW_COLUMNS.values()))
        self.assertEqual((row['参访人数'], row['意向参访时间'], row['联系状态']), (8,'22:37','待联系'))
        self.assertEqual(len(self.http.inbox),1)
        message = next(iter(self.http.inbox.values()))[1]
        self.assertIn(row['实际提交时间'],message)
        self.assertNotIn(row['联系电话'],message)
        self.assertNotIn(row['学生姓名'],message)
        row.update({'联系状态':'已参观','老师备注':'完成虚构演练'})
        self.now += 65
        self.worker.tick()
        self.assertEqual(self.worker.row(first.json['id'])['status'],'已参观')

    def test_rollback_and_destination_change_guard(self):
        self.db.execute("BEGIN")
        sync.enqueue(self.db, "ROLLBACK", "create")
        self.db.rollback()
        self.assertEqual(self.db.execute("SELECT count(*) FROM sync_jobs").fetchone()[0],0)
        self.api.fingerprint = "different-table"
        with self.assertRaisesRegex(sync.SyncError, "destination_changed"):
            self.make_worker()


if __name__ == "__main__":
    unittest.main(verbosity=2)
