"""project/ のデザイン（.dc.html）から、Vercel で公開できる静的サイトを public/ に書き出す。

使い方（リポジトリのいちばん上で）:
    python3 src/export_site.py

- 各ページの見た目（HTML）を「設計図（JSON）」に変換し、site/dc-lite.js がブラウザで組み立てる。
- ページ間リンク（X.dc.html）を公開用のアドレス（/x）に、画像（/_blob/…）を /assets/… に置き換える。
- 受講申込書ページの「申込書（PDF）」ボタンは、見本では画像を表示していたが、公開版では PDF を開くリンクにする。
"""
import html
import json
import os
import re
import shutil
from html.parser import HTMLParser
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECT = os.path.join(ROOT, 'project')
OUT = os.path.join(ROOT, 'public')

# 公開するページ: (元のファイル, 公開ファイル名)
PAGES = [
    ('Main', 'index'),
    ('Teacher', 'teacher'),
    ('Gaikoku', 'gaikoku'),
    ('Moushikomi', 'moushikomi'),
    ('Joseikin', 'joseikin'),
    ('Toiawase', 'toiawase'),
    ('Yoyaku', 'yoyaku'),
]
LINKS = {f'{src}.dc.html': ('/' if dst == 'index' else '/' + dst) for src, dst in PAGES}
LINKS['ToiawaseKyujin.dc.html'] = '/toiawase?kind=' + quote('求人応募')

BLOB = json.load(open(os.path.join(ROOT, 'assets', 'blob-map.json'), encoding='utf-8'))
PDF = {  # 受講申込書ページのボタン → PDF
    'tama': '/assets/pdf/' + quote('受講申込書_玉掛け19H.pdf'),
    'c20': '/assets/pdf/' + quote('受講申込書_小型移動式クレーン20H.pdf'),
    'c16': '/assets/pdf/' + quote('受講申込書_小型移動式クレーン16H.pdf'),
}

VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
SVG_VOID = {'path', 'circle', 'rect', 'line', 'ellipse', 'polyline', 'polygon', 'stop', 'use'}


def fix_url(v):
    if v in LINKS:
        return LINKS[v]
    m = re.match(r'^(\w+\.dc\.html)(#.*)$', v)
    if m and m.group(1) in LINKS:
        return LINKS[m.group(1)] + m.group(2)
    if v.startswith('/_blob/'):
        return '/' + BLOB[v]
    return v


class Tree(HTMLParser):
    """x-dc の中身をネストしたリスト [tag, {attrs}, [children]] にする。属性名の大文字小文字を保つため自前で読む。"""

    def __init__(self, raw):
        super().__init__(convert_charrefs=True)
        self.raw_attrs = raw
        self.root = ['root', {}, []]
        self.stack = [self.root]
        self.idx = 0

    def handle_starttag(self, tag, attrs, closed=False):
        names = self.raw_attrs[self.idx] if self.idx < len(self.raw_attrs) else []
        self.idx += 1
        fixed = {}
        for i, (k, v) in enumerate(attrs):
            name = names[i] if i < len(names) and names[i].lower() == k else k
            v = '' if v is None else v
            if name in ('href', 'src'):
                v = fix_url(v)
            fixed[name] = v
        node = [tag, fixed, []]
        self.stack[-1][2].append(node)
        if not closed and tag not in VOID and tag not in SVG_VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs, closed=True)

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        if data:
            self.stack[-1][2].append(data)


def parse(fragment):
    # HTMLParser は属性名を小文字にするので、元の書き方（onClick など）を別に拾っておく
    raw = []
    for m in re.finditer(r'<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+))?)*)\s*/?>', fragment):
        raw.append(re.findall(r'\s([^\s=>/]+)(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+))?', m.group(2)))
    t = Tree(raw)
    t.feed(fragment)
    t.close()
    return t.root[2]


def strip_ws(nodes):
    out = []
    for n in nodes:
        if isinstance(n, str):
            if n.strip() == '' and '\n' in n:
                continue
            out.append(n)
        else:
            n[2] = strip_ws(n[2]) if n[0] not in ('pre', 'textarea') else n[2]
            out.append(n)
    return out


def pdf_links(nodes):
    """受講申込書ページ: 「申込書（PDF）」ボタンを PDF へのリンクに替え、見本用の画像表示を外す。"""
    out = []
    for n in nodes:
        if isinstance(n, list):
            a = n[1]
            m = re.match(r'^\{\{pv_(\w+)\}\}$', a.get('onClick', ''))
            if n[0] == 'button' and m:
                style = a.get('style', '').replace('font: inherit; cursor: pointer; ', '')
                n = ['a', {'href': PDF[m.group(1)], 'target': '_blank', 'rel': 'noopener', 'style': style}, n[2]]
            elif n[0] == 'sc-if' and re.match(r'^\{\{op_\w+\}\}$', a.get('value', '')):
                continue
            else:
                n[2] = pdf_links(n[2])
        out.append(n)
    return out


def safe_json(o):
    return json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')


def export(src, dst):
    s = open(os.path.join(PROJECT, src + '.dc.html'), encoding='utf-8').read()
    title = html.unescape(re.search(r'<title>(.*?)</title>', s, re.S).group(1).strip())
    body = re.search(r'<x-dc>(.*)</x-dc>', s, re.S).group(1)
    helmet = ''
    hm = re.search(r'<helmet>(.*?)</helmet>', body, re.S)
    if hm:
        helmet = hm.group(1).strip()
        body = body[:hm.start()] + body[hm.end():]
    sm = re.search(r"<script type=\"text/x-dc\" data-dc-script data-props='(.*?)'>(.*?)</script>", s, re.S)
    props, code = html.unescape(sm.group(1)), sm.group(2)
    tree = strip_ws(parse(body))
    if src == 'Moushikomi':
        tree = pdf_links(tree)
    page = f'''<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
{helmet}
</head>
<body>
<div id="dc-root"></div>
<noscript><p style="padding:24px">このページを表示するには JavaScript を有効にしてください。</p></noscript>
<script type="application/json" id="dc-tree">{safe_json(tree)}</script>
<script type="application/json" id="dc-props">{props.replace('</', '<\\/')}</script>
<script type="text/plain" id="dc-code">{code.replace('</', '<\\/')}</script>
<script src="/morphdom.min.js"></script>
<script src="/dc-lite.js"></script>
</body>
</html>
'''
    with open(os.path.join(OUT, dst + '.html'), 'w', encoding='utf-8') as f:
        f.write(page)


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    shutil.copytree(os.path.join(ROOT, 'assets'), os.path.join(OUT, 'assets'),
                    ignore=shutil.ignore_patterns('blob-map.json'))
    for name in ('dc-lite.js', 'morphdom.min.js'):
        shutil.copy(os.path.join(ROOT, 'site', name), OUT)
    for src, dst in PAGES:
        export(src, dst)
    print('public/ に書き出しました:', ', '.join(d + '.html' for _, d in PAGES))


if __name__ == '__main__':
    main()
