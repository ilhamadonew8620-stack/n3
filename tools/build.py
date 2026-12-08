"""Gabungkan index.html + css + js menjadi satu file: main-satu-file.html.
Jalankan dari folder repo:  python3 tools/build.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="css/style.css">',
                    '<style>\n' + (root / 'css/style.css').read_text(encoding='utf-8') + '\n</style>')
def inline(m):
    code = (root / m.group(1)).read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>\n' + code + '\n</script>'
html = re.sub(r'<script src="([^"]+)"></script>', inline, html)
(root / 'main-satu-file.html').write_text(html, encoding='utf-8')
print('OK', len(html), 'byte')
