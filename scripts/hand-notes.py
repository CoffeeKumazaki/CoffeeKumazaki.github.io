#!/usr/bin/env python3
"""手書きメモの文言を「殴り書きクレヨン」（Do-Font）のアウトラインにして src/data/handNotes.json に書き出す。

フォントは再配布禁止なので、リポジトリにもサイトにも置かない。使う文言だけを SVG のパスに変換して埋め込む。
メモの文言を増やしたら PHRASES に足して、もう一度実行する（フォントにない字・形が空の字があると止まる）。

    python3 scripts/hand-notes.py [フォントの zip か ttf]   # 省略時は ~/Downloads/crayonfont.zip

必要なもの: fontTools（pip install fonttools）
"""

import io
import json
import sys
import zipfile
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

PHRASES = [
    "緑はここだけ",
    "動かすと星がついてくる",
    "押すと 煎る ⇔ ドリップ",
    "再生ボタンで 読む速さに合わせてスクロール",
    "いま読んでいる段落は",
    "白く光る",
]

# 1em を 100 とする座標で書き出す（表示側で font-size に合わせて拡縮する）
EM = 100
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "handNotes.json"


def load_font(src: Path) -> TTFont:
    if src.suffix == ".zip":
        with zipfile.ZipFile(src) as z:
            name = next(n for n in z.namelist() if n.lower().endswith((".ttf", ".otf")))
            return TTFont(io.BytesIO(z.read(name)))
    return TTFont(src)


def outline(font: TTFont, text: str) -> dict:
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    scale = EM / font["head"].unitsPerEm
    ascent = font["hhea"].ascent
    pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}".rstrip("0").rstrip("."))
    x = 0
    for ch in text:
        name = cmap.get(ord(ch))
        if name is None:
            raise SystemExit(f"フォントに「{ch}」がありません: {text}")
        # 対応表にはあっても形が空の字がある（焙・⇄・▶ など）。空白以外で空なら止める
        bounds = BoundsPen(glyphs)
        glyphs[name].draw(bounds)
        if bounds.bounds is None and not ch.isspace():
            raise SystemExit(f"フォントの「{ch}」は形が空です。言い回しを変えてください: {text}")
        # y を反転し、上端（ascent）を 0 にそろえる
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, x * scale, ascent * scale)))
        x += hmtx[name][0]
    height = (ascent - font["hhea"].descent) * scale
    return {"d": pen.getCommands(), "w": round(x * scale, 1), "h": round(height, 1)}


def main() -> None:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / "Downloads" / "crayonfont.zip"
    font = load_font(src)
    data = {text: outline(font, text) for text in PHRASES}
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent="\t") + "\n", encoding="utf-8")
    print(f"{len(data)} 件を書き出しました: {OUT}")


if __name__ == "__main__":
    main()
