"""리얼 타이중 표지 빌드 스크립트.

cover.src.svg 에 쓰인 글자만 남긴 폰트(Jua, Do Hyeon)를 내장해
cover.svg / cover.pdf / cover.png 를 만든다.

필요: pip install fonttools brotli, Playwright(Chromium)
실행: python3 real-taichung/cover/build.py
"""
import base64, io, pathlib, re, subprocess, urllib.request

from fontTools import subset
from fontTools.ttLib import TTFont

HERE = pathlib.Path(__file__).resolve().parent
CACHE = HERE / ".fonts"
FONTS = {
    "Jua": "https://raw.githubusercontent.com/google/fonts/main/ofl/jua/Jua-Regular.ttf",
    "Do Hyeon": "https://raw.githubusercontent.com/google/fonts/main/ofl/dohyeon/DoHyeon-Regular.ttf",
}

src = (HERE / "cover.src.svg").read_text(encoding="utf-8")
text = "".join(re.findall(r">([^<>]+)</text>", src))
chars = "".join(sorted(set(text))) + " "

faces = []
CACHE.mkdir(exist_ok=True)
for family, url in FONTS.items():
    path = CACHE / url.rsplit("/", 1)[1]
    if not path.exists():
        urllib.request.urlretrieve(url, path)
    font = TTFont(path)
    opts = subset.Options()
    opts.flavor = "woff2"
    sub = subset.Subsetter(opts)
    sub.populate(text=chars)
    sub.subset(font)
    buf = io.BytesIO()
    font.flavor = "woff2"
    font.save(buf)
    b64 = base64.b64encode(buf.getvalue()).decode()
    faces.append(f"@font-face{{font-family:'{family}';src:url(data:font/woff2;base64,{b64}) format('woff2');}}")

svg = src.replace("/*FONTS*/", "\n".join(faces))
(HERE / "cover.svg").write_text(svg, encoding="utf-8")

html = f"""<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">
<style>@page{{size:152mm 215mm;margin:0}}html,body{{margin:0;padding:0}}svg{{display:block}}</style>
</head><body>{svg}</body></html>"""
tmp = HERE / ".render.html"
tmp.write_text(html, encoding="utf-8")

js = f"""
const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch();
  const p = await b.newPage({{ viewport: {{ width: 574, height: 813 }}, deviceScaleFactor: 2.6 }});
  await p.goto('file://{tmp}');
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({{ path: '{HERE / "cover.png"}', clip: {{ x: 0, y: 0, width: 574.5, height: 812.6 }} }});
  await p.pdf({{ path: '{HERE / "cover.pdf"}', width: '152mm', height: '215mm', printBackground: true, pageRanges: '1' }});
  await b.close();
}})();
"""
subprocess.run(["node", "-e", js], check=True)
tmp.unlink()
print("done:", [f.name for f in HERE.glob("cover.*")])
