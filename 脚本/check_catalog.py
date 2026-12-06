"""Validate identities, routes, shot/audio bindings and shipped binary model tags."""
import json
import re
import struct
from pathlib import Path

project = Path(__file__).resolve().parents[1]
assets = project / "实时"

def read(name):
    return json.loads((assets / name).read_text())

catalog = read("buildings.json")
by_id = {building["id"]: building for building in catalog}
assert len(by_id) == len(catalog)
names = [term for b in catalog for term in [b["name"], *b["aliases"]]]
assert len(set(names)) == len(names)
assert by_id["ZHC-002"]["use"] == "学生活动中心"
assert by_id["ZHC-004"]["use"] == "学生文体中心"
assert by_id["ZHC-004"]["rooms"] == ["一层休闲厅", "二层图书馆", "三层篮球场"]
voices = read("voice.json")
scripts = read("building-voice.json")
profile = read("guide-profile.json")
story = read("story.json")
old_names = {name for b in catalog if b["id"].startswith("ZHC") for name in b["aliases"]}
def check_track(voice, lines):
    track = voices[voice]
    assert [cue["text"] for cue in track["cues"]] == [s.format(**profile) for s in lines], voice
    assert not any(old in line for old in old_names for line in lines)
    assert track["file"] == f"voice/{voice}.m4a" and (assets / track["file"]).is_file()
    previous = -1
    for cue in track["cues"]:
        assert previous <= cue["start"] < cue["end"]
        previous = cue["end"]
    return voice

checked = {check_track("boot", profile["openingVoice"])}
for building in catalog:
    if "narration" in building:
        assert scripts[building["id"]] == building["narration"]
for id_, voice in scripts.items():
    assert id_ == "arrival" or id_ in by_id
    checked.add(check_track(voice["id"], voice["lines"]))
for ch in story["chapters"]:
    assert set(ch["buildings"] + ch["hotspots"]) <= by_id.keys()
    checked.add(check_track(ch["id"], ch["lines"]))
    for shot in ch["shots"]:
        place = shot["placeId"]
        assert place in (None, "arrival") or place in ch["buildings"]
        if "voiceId" in shot:
            checked.add(check_track(shot["voiceId"], [ch["lines"][shot["cue"]]]))
            wrong_names = {b["name"] for b in catalog if b["id"] != place}
            assert not any(name in ch["lines"][shot["cue"]] for name in wrong_names), shot
assert checked == voices.keys()
assert {p.stem for p in (assets/"voice").glob("*.m4a")} == checked
roads = read("校园路网.json")
road_nodes = {tuple(pt) for walk in roads["walks"] for pt in walk["points"]}
assert set(b["id"] for b in roads["buildings"]) <= by_id.keys()
assert all(tuple(b["routeStop"]) in road_nodes for b in catalog if "routeStop" in b)
models = {}
for file in sorted(assets.glob("*.glb")):
    with file.open("rb") as stream:
        header = stream.read(20)
        assert header[:4] == b"glTF" and header[16:20] == b"JSON"
        scene = json.loads(stream.read(struct.unpack_from("<I",header,12)[0]))
    tags = set()
    for node in scene["nodes"]:
        tags.update(re.findall(r"^ZHC-[0-9A-Z]+", node.get("name","")))
        if "buildingId" in node.get("extras", {}):
            tags.add(node["extras"]["buildingId"])
    assert tags <= by_id.keys() | {"arrival"}, (file, tags-by_id.keys())
    models[file.name] = sorted(tags)
report = {"placeIds":list(by_id), "models":models, "audioCount":len(checked),
          "chapters":len(story["chapters"]),"shots":sum(len(c["shots"]) for c in story["chapters"]),
          "singleShotTracks":sum("voiceId" in s for c in story["chapters"] for s in c["shots"])}
(project/"核验/建筑讲解/资源关联.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n")
print("校验通过", report["audioCount"], "段语音", len(models), "个 GLB")
