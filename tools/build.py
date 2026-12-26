"""Reproducible complete manual ZIP; run with Python 3 from any directory."""
import json, pathlib, hashlib, zipfile, re, subprocess, tempfile, sys
ROOT=pathlib.Path(__file__).resolve().parents[1]
target=pathlib.Path(sys.argv[1]).resolve() if len(sys.argv)>1 else ROOT.parent
target.mkdir(parents=True,exist_ok=True)
manifest=json.loads((ROOT/"module.json").read_text())
vid=manifest["version"]; module=manifest["id"]
files=sorted(p for p in ROOT.rglob("*") if p.is_file() and not any(x in p.relative_to(ROOT).parts for x in (".git","__pycache__")))
def hashfile(p):return hashlib.sha256(p.read_bytes()).hexdigest()
assert vid=="14.0.0-dev.2" and module=="zft-fate"
assert hashfile(ROOT/"reference/shareddice-2.3.0-supplied.zip")=="689e55fe68fce881c0f5a262db1ada0134c5c0a4f532f16ed11f1fe3d978d103"
for p in files:
 if p.suffix==".json":json.loads(p.read_text())
 if p.suffix in (".mjs",".cjs"):
  subprocess.run(["node","--check",str(p)],check=True)
  for ref in re.findall(r'(?:from\s+|import\s*)["\'](\.[^"\']+)["\']',p.read_text()):assert (p.parent/ref).is_file(),(p,ref)
for p in manifest["esmodules"]+manifest["styles"]+[l["path"] for l in manifest["languages"]]:assert (ROOT/p).is_file()
assert vid in (ROOT/"scripts/core/economy.mjs").read_text()
assert vid in (ROOT/"README.md").read_text()
# Restricted flat stylesheet structural check; not a full CSS parser.
css=(ROOT/"styles/fate.css").read_text()
rules=re.findall(r'([^{}]+)\{([^{}]+)\}',css)
assert len(rules)==css.count("{")==css.count("}")
for selector,body in rules:
 assert selector.strip().startswith(".zft-fate-")
 for item in body.split(";"):
  if item.strip():assert ":" in item and item.split(":",1)[1].strip()
runtime=[p for p in files if p.relative_to(ROOT).parts[0]!="reference"]
def build(out,entries):
 with zipfile.ZipFile(out,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
  for p in entries:
   info=zipfile.ZipInfo(module+"/"+p.relative_to(ROOT).as_posix(),(2026,12,25,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16;z.writestr(info,p.read_bytes(),compresslevel=9)
 with zipfile.ZipFile(out) as z:
  assert z.testzip() is None;assert len(z.namelist())==len(set(z.namelist()))==len(entries);assert all(p.startswith(module+"/") for p in z.namelist());assert module+"/module.json" in z.namelist()
  for p in entries:assert z.read(module+"/"+p.relative_to(ROOT).as_posix())==p.read_bytes()
 return hashfile(out)
zipname=f"{module}-v{vid}.zip"
out=target/zipname
sha=build(out,runtime)
source=target/f"{module}-v{vid}-source-checkpoint.zip";srcsha=build(source,files)
with tempfile.TemporaryDirectory() as tmp:
 p=pathlib.Path(tmp);assert build(p/zipname,runtime)==sha
 with zipfile.ZipFile(out) as z:z.extractall(p/"extracted")
 extracted=p/"extracted"/module;testfiles=sorted((extracted/"tests").glob("*.test.mjs"))
 proc=subprocess.run(["node","--test",*map(str,testfiles)],capture_output=True,text=True,check=True)
 print(proc.stdout)
report={"module":module,"version":vid,"baseBranch":"develop-v14","baseCommit":"9d787a8b2b3e18c9c792e4475516641c71e5c35e","remoteWrites":False,"previousLocalArtifact":{"version":"14.0.0-dev.1","sha256":"15bf5c549249113a5c9e39521f4ca43cfee68bc025a97831e87457b927e6ed7b","sourceCheckpointSHA256":"4430952e1aefba12956ca69ecd33cd682e69ff1192db76ccf86547f50187b0d3"},"scope":"Isolate native player-row mouse events from Fate icon controls; no resource schema or CSS changes","channel":"manual extraction","evidence":"locally-validated","target":"Foundry 14.371 / D&D5e 6.1.2, last recorded; actual runtime not tested","archive":{"name":out.name,"sha256":sha,"bytes":out.stat().st_size,"files":len(runtime)},"sourceCheckpoint":{"name":source.name,"sha256":srcsha,"bytes":source.stat().st_size,"files":len(files)},"sourceHashes":{p.relative_to(ROOT).as_posix():hashfile(p) for p in files},"archiveFiles":[module+"/"+p.relative_to(ROOT).as_posix() for p in runtime],"checks":{"json":"pass","jsSyntax":"pass","relativeImports":"pass","manifestPaths":"pass","versionConsistency":"pass","cssStructure":"pass; full CSS parser unavailable","zipCRC":"pass","deterministicRebuild":"pass","extractedTests":proc.stdout,"protectedOriginalArchive":"pass","liveFoundry":"NOT TESTED (dev.1 owner-reported artwork/HUD pass retained)","browserDOM":"NOT TESTED; Chromium executable unavailable. Node EventTarget regression passed; real browser fixture retained."},"limitations":["Manual GM approvals for player actions; no trusted automatic transport","One active GM browser only; no cross-client concurrency guarantee","World setting and User flag permissions need live validation","No reward engine, optional integration, migration or art embedded","In-memory chat grouping; durable notification recovery deferred","No CSS runtime render/full parser or live Foundry test"]}
(target/f"{module}-v{vid}-build-report.json").write_text(json.dumps(report,indent=2)+"\n")
print(sha,srcsha)
