"""Write videos.json with every public video and Short of the Pastify channel."""
import json, subprocess, sys
CHANNEL = "https://www.youtube.com/channel/UCz-v76_bT_ZTYa0kwa90LAQ"
videos = {}
for tab in ("videos", "shorts"):
    r = subprocess.run(["yt-dlp", "--flat-playlist", "-J", f"{CHANNEL}/{tab}"], capture_output=True, text=True)
    if r.returncode:
        print(tab, r.stderr[-500:])
        if "does not have a" not in r.stderr:
            sys.exit(1)  # keep the old list rather than save a partial one
        continue
    for e in json.loads(r.stdout).get("entries", []):
        videos[e["id"]] = {"id": e["id"], "title": e.get("title") or "Pastify video"}
if not videos:
    sys.exit("No videos found")
with open("videos.json", "w", encoding="utf-8") as f:
    json.dump(list(videos.values()), f, ensure_ascii=False, indent=1)
print(len(videos), "videos")
