#!/usr/bin/env python3
"""Make one 1200x630 link-preview image per case study.

Reads data/cases.js (through node), writes public/images/og/<slug>.png.
Usage, from the repo root:  python3 scripts/og/make_og_images.py [--only slug]
Run it after adding or editing a case in data/cases.js, then run node build.js.
Needs Pillow (pip install pillow). Fonts sit next to this file.
"""
import argparse, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1200, 630
PAD_X, PAD_TOP, PAD_BOTTOM = 80, 72, 64

GREEN = (0x1F, 0x3A, 0x2B)
PALE = (0xDD, 0xE5, 0xDA)
PALE_2 = (0xB9, 0xC7, 0xBC)      # --text-secondary on green
MARIGOLD = (0xE0, 0xA4, 0x3C)
RULE = (0x3E, 0x57, 0x49)        # pale at ~20% over green

def font(name, size):
    return ImageFont.truetype(os.path.join(HERE, 'fonts', name), size)

def wrap(draw, text, f, max_w):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=f) <= max_w or not cur:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def fit(draw, text, name, sizes, max_w, max_lines):
    for s in sizes:
        f = font(name, s)
        lines = wrap(draw, text, f, max_w)
        if len(lines) <= max_lines:
            return f, s, lines
    return f, s, lines

def route(draw, x, y, scale, colour):
    # The dashed "route" mark from public/images/field-marks.svg (160x50), drawn as dots.
    import math
    def bez(p0, p1, p2, p3, t):
        u = 1 - t
        return tuple(u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d for a, b, c, d in zip(p0, p1, p2, p3))
    segs = [((5, 35), (35, -10), (50, 55), (90, 25)),
            ((90, 25), (130, -5), (125, 5), (150, 15))]
    pts = []
    for s in segs:
        pts += [bez(*s, t / 60) for t in range(61)]
    acc, on = 0.0, True
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        d = math.hypot(x2 - x1, y2 - y1)
        acc += d
        if on:
            draw.line([(x + x1*scale, y + y1*scale), (x + x2*scale, y + y2*scale)], fill=colour, width=max(2, int(1.5*scale)))
        if acc > (4 if on else 5):
            acc, on = 0.0, not on
    r = 3 * scale
    draw.ellipse([x + 5*scale - r, y + 35*scale - r, x + 5*scale + r, y + 35*scale + r], fill=colour)
    draw.line([(x + 142*scale, y + 7*scale), (x + 152*scale, y + 15*scale), (x + 140*scale, y + 18*scale)], fill=colour, width=max(2, int(1.5*scale)), joint='curve')

def smart(text):
    return text.replace("'", '’')

def make(case, out_dir):
    img = Image.new('RGB', (W, H), GREEN)
    d = ImageDraw.Draw(img)
    max_w = W - 2 * PAD_X

    # Top label: CASE STUDY · CLIENT
    label = f"CASE STUDY  ·  {case['client'].upper()}"
    lf = font('DMSans-Medium.ttf', 22)
    x = PAD_X
    for ch in label:                      # light letter spacing
        d.text((x, PAD_TOP), ch, font=lf, fill=MARIGOLD)
        x += d.textlength(ch, font=lf) + 2.2
    route(d, W - PAD_X - 160*1.1, PAD_TOP - 14, 1.1, MARIGOLD)

    # Question, in the display serif, as large as fits in 3 lines (4 at the smallest size)
    q = smart(case['question'])
    qf, qs, qlines = fit(d, q, 'DMSerifDisplay-Regular.ttf', [72, 68, 64, 60, 56], max_w, 3)
    if len(qlines) > 3:
        qf, qs, qlines = fit(d, q, 'DMSerifDisplay-Regular.ttf', [52, 48], max_w, 4)
    lh = int(qs * 1.12)
    sf = font('DMSans-Regular.ttf', 30)
    slines = wrap(d, smart(case['subtitle']), sf, max_w)[:2]
    gap, slh = 30, 40
    block = lh * len(qlines) + gap + slh * len(slines)
    top, bottom = PAD_TOP + 50, H - PAD_BOTTOM - 30 - 24     # under the label, above the footer rule
    y = top + max(0, (bottom - top - block) // 2)

    # Question, then the result line (the case subtitle) in marigold
    for line in qlines:
        d.text((PAD_X, y), line, font=qf, fill=PALE)
        y += lh
    y += gap
    for line in slines:
        d.text((PAD_X, y), line, font=sf, fill=MARIGOLD)
        y += slh

    # Footer: rule, name, site
    fy = H - PAD_BOTTOM - 30
    d.line([(PAD_X, fy - 24), (W - PAD_X, fy - 24)], fill=RULE, width=1)
    nf = font('DMSans-Medium.ttf', 26)
    tf = font('DMSans-Regular.ttf', 24)
    d.text((PAD_X, fy), 'Akshat Kharbanda', font=nf, fill=PALE)
    nx = PAD_X + d.textlength('Akshat Kharbanda', font=nf)
    d.text((nx + 14, fy + 2), '·  The Business Backpacker', font=tf, fill=PALE_2)
    site = 'akshatkharbanda.com'
    d.text((W - PAD_X - d.textlength(site, font=tf), fy + 2), site, font=tf, fill=PALE_2)

    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, f"{case['slug']}.png")
    img.save(path, optimize=True)
    return path, qs, len(qlines), len(slines)

def load_cases(root):
    js = "process.stdout.write(JSON.stringify(require(process.argv[1])))"
    out = subprocess.check_output(['node', '-e', js, os.path.join(root, 'data', 'cases.js')])
    return json.loads(out)

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--root', default='.')
    ap.add_argument('--out', default=None)
    ap.add_argument('--only', default=None)
    a = ap.parse_args()
    out = a.out or os.path.join(a.root, 'public', 'images', 'og')
    for c in load_cases(a.root):
        if a.only and c['slug'] != a.only:
            continue
        p, qs, ql, sl = make(c, out)
        print(f"{p}  question {qs}px x{ql} lines, result x{sl}")
