"""Write news.json: headlines and links only, from publishers' own RSS feeds."""
import json, re, urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
FEEDS = [  # source, subject, language, url
    ("PIB", "polity", "en", "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3"),
    ("PIB", "polity", "hi", "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=2&Regid=3"),
    ("The Hindu", "polity", "en", "https://www.thehindu.com/news/national/feeder/default.rss"),
    ("The Hindu", "economics", "en", "https://www.thehindu.com/business/Economy/feeder/default.rss"),
    ("The Hindu", "geography", "en", "https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss"),
    ("The Hindu", "history", "en", "https://www.thehindu.com/society/history-and-culture/feeder/default.rss"),
    ("BBC Hindi", "polity", "hi", "https://feeds.bbci.co.uk/hindi/rss.xml"),
]
out, seen = [], set()
for source, subject, lang, url in FEEDS:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (PastifyNews)"})
        root = ET.fromstring(urllib.request.urlopen(req, timeout=30).read().strip())
        n = 0
        for item in root.iter("item"):
            title = re.sub(r"\s+", " ", item.findtext("title") or "").strip()
            link = (item.findtext("link") or "").strip().replace("http://", "https://")
            if not title or not link.startswith("https://") or link in seen:
                continue
            try:
                date = parsedate_to_datetime(item.findtext("pubDate")).strftime("%d %b %Y")
            except Exception:
                date = ""
            seen.add(link)
            out.append(dict(title=title, link=link, date=date, source=source, subject=subject, lang=lang))
            n += 1
            if n == 8:
                break
        print("OK", n, source, lang, subject)
    except Exception as e:
        print("FAIL", source, lang, subject, e)
if not out:
    raise SystemExit("No news fetched")
json.dump(out, open("news.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
