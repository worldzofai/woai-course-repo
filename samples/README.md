# Sample material

Small, made-up files for the use-case modules (video, animation, websites, productivity, quick wins),
so every lab has something to work on even if you don't have your own. Copy what you need into the
project folder your lesson names. Nothing here is used by the notes app.

| Path | What it is | Used for |
|---|---|---|
| `data/customers.csv` | 50 fictional customers (first name, city, plan) | personalised videos from a CSV (Remotion), mail-merge examples |
| `data/menu.csv` | Bakery menu, 15 items | Webflow / CMS import, site redesign |
| `site/riverside-bakery/` | A deliberately dated one-page bakery site (fictional business) | "redesign an old site" labs |
| `logo/logo.svg` | Simple logo with named parts (`#page`, `#fold`, `#line1-3`) | SVG / GSAP logo animation |
| `my-admin/` | Personal-admin folder: `inbox/`, `finance/bills.md`, `finance/transactions.csv` (messy bank export: mixed date formats, a duplicate charge), empty `digest/` | weekly digest / personal-admin routines, finance clean-up |
| `vault/` | A tiny Obsidian vault with links, tags, front matter and TODOs | second-brain / vault automation labs |
| `guide/` | Three short chapters | building an ebook with pandoc |

Hardware labs (ESP32, Raspberry Pi) need your own board. The `POST /api/readings` endpoint they
post to is built during the lab.

## Video and audio

We don't ship video or music files (size and rights). Use your own recording, or make stand-in
files with [ffmpeg](https://ffmpeg.org) 5 or newer:

```bash
mkdir -p media/raw
# 60 s "talking head" stand-in: test picture, a voice-like tone with 3 silent pauses (for jump cuts)
ffmpeg -f lavfi -i testsrc2=size=1920x1080:rate=30 \
  -f lavfi -i "sine=frequency=220:sample_rate=48000,volume='if(between(t,12,15)+between(t,30,34)+between(t,47,50),0,1)':eval=frame" \
  -t 60 -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest media/raw/ep12.mp4
# 5 s intro and 30 s music bed
ffmpeg -f lavfi -i "color=c=0x2f6fed:size=1920x1080:rate=30" -t 5 -pix_fmt yuv420p media/raw/intro.mp4
ffmpeg -f lavfi -i "sine=frequency=330:sample_rate=48000" -t 30 -q:a 4 media/raw/music.mp3
```

Rename them to whatever your lesson uses (`episode-07.wav`, `song.mp3`, `voice.mp3`, ...). Keep
`media/` out of Git: add it to `.gitignore` as the video lessons show.
