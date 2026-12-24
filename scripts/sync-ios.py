"""Synchronizuje zasoby wersji webowej z aplikacją iOS."""
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
src = root / 'web'
dst = root / 'ios' / 'Web'
dst.mkdir(exist_ok=True)
for pattern in ('*.css', 'cardio.png', '*.jpg', '*.ttf', '*.txt', 'icons.js', 'zxing.js'):
    for path in src.glob(pattern):
        shutil.copyfile(path, dst / path.name)
js = (src / 'app.js').read_text(encoding='utf8')
start = 'async function liveScan(){'
assert js.count(start) == 1
js = js.replace(start, start + """
if(window.webkit?.messageHandlers?.scanner){
  window.webkit.messageHandlers.scanner.postMessage("start")
  return
}""")
bridge = (root / 'ios' / 'camera.js').read_text(encoding='utf8')
(dst / 'app.js').write_text(js + '\n' + bridge, encoding='utf8')
html = (src / 'index.html').read_text(encoding='utf8')
html = html.replace('layout.css?v=25', 'layout.css').replace('app.js?v=25', 'app.js')
html = '\n'.join(line for line in html.splitlines() if not line.startswith('<link rel='))
html = html.replace('<script src=install.js></script>', '')
html = html.replace('Instalacja i udostępnianie', 'Skaner').replace('installMenu()', 'go(2);scanBox(true)')
html = html.replace('data-lucide="share"', 'data-lucide="scan-line"').replace('<span>Aplikacja</span>', '<span>Skanuj</span>')
(dst / 'index.html').write_text(html + '\n', encoding='utf8')
