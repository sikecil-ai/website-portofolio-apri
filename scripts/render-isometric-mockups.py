#!/usr/bin/env python3
"""
INKARSA 3D Isometric MacBook Pro Mockup Factory
Warps any real desktop screenshot onto the 3D floating MacBook Pro master
using exact 4-point perspective homography + transparent WebP export.
"""
import os
import shutil
from collections import deque
import numpy as np
from PIL import Image, ImageFilter

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MASTER_SRC = os.path.join(REPO_ROOT, 'scripts', 'assets', 'macbook-master-chroma.jpg')
OUT_DIR = os.path.join(REPO_ROOT, 'public', 'images', 'mockups')

TARGETS = [
    ('public/images/screenshots/g7kaih/g7kaih-01-desktop-overview-statistik.png', 'laptop-g7kaih.webp'),
    ('public/images/screenshots/komando/komando-desktop-cockpit.png', 'laptop-komando.webp'),
    ('public/images/screenshots/sipalingrekap/sipalingrekap-01-dashboard-cms-statistik.png', 'laptop-rekap.webp'),
]


def find_perspective_coeffs(dst_pts, src_pts):
    """Solve 8x8 linear system for PIL Image.Transform.PERSPECTIVE (dst -> src)."""
    matrix = []
    for (x, y), (u, v) in zip(dst_pts, src_pts):
        matrix.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        matrix.append([0, 0, 0, x, y, 1, -v * x, -v * y])
    A = np.array(matrix, dtype=np.float64)
    B = np.array([c for pt in src_pts for c in pt], dtype=np.float64)
    return tuple(np.linalg.solve(A, B).tolist())


def detect_chroma_screen(arr):
    """Detect chroma-key green screen mask and its 4 exact corners (TL, TR, BR, BL)."""
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)

    # Strong green screen core mask
    core = (g > 150) & ((g - r) > 55) & ((g - b) > 55)
    ys, xs = np.where(core)
    if len(xs) < 500:
        raise RuntimeError('Chroma-key green screen not detected in master image!')

    # Exact quadrilateral corners using sums/diffs
    s = xs + ys
    d = xs - ys
    tl = (int(xs[np.argmin(s)]), int(ys[np.argmin(s)]))
    br = (int(xs[np.argmax(s)]), int(ys[np.argmax(s)]))
    tr = (int(xs[np.argmax(d)]), int(ys[np.argmax(d)]))
    bl = (int(xs[np.argmin(d)]), int(ys[np.argmin(d)]))

    # Soft green spill mask for smooth anti-aliased edges (including bezel border)
    green_strength = np.clip((g - np.maximum(r, b) - 20) / 80.0, 0.0, 1.0)
    return (tl, tr, br, bl), green_strength


def build_transparent_alpha(arr):
    """Edge-connected flood-fill to turn pure white studio background transparent while keeping soft shadow."""
    h, w, _ = arr.shape
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)

    is_white = (r >= 242) & (g >= 242) & (b >= 242) & ((np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)) <= 12)
    visited = np.zeros((h, w), dtype=bool)
    bg = np.zeros((h, w), dtype=bool)
    q = deque()

    for x in range(w):
        for y in (0, h - 1):
            if is_white[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if is_white[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        bg[cy, cx] = True
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h and not visited[ny, nx] and is_white[ny, nx]:
                visited[ny, nx] = True
                q.append((nx, ny))

    alpha = np.where(bg, 0, 255).astype(np.uint8)
    alpha_img = Image.fromarray(alpha, mode='L').filter(ImageFilter.GaussianBlur(radius=0.8))
    return alpha_img


def render_all():
    os.makedirs(OUT_DIR, exist_ok=True)
    master = Image.open(MASTER_SRC).convert('RGB')
    mw, mh = master.size
    m_arr = np.array(master)

    corners, green_mask = detect_chroma_screen(m_arr)
    print(f'Master: {mw}x{mh} | Screen corners (TL,TR,BR,BL): {corners}')
    alpha_img = build_transparent_alpha(m_arr)
    bbox = alpha_img.getbbox()

    # Slight 2px outward expansion on dst corners so zero green fringe remains along bezel
    tl, tr, br, bl = corners
    dst_pts = [
        (tl[0] - 2, tl[1] - 2),
        (tr[0] + 2, tr[1] - 2),
        (br[0] + 2, br[1] + 2),
        (bl[0] - 2, bl[1] + 2),
    ]

    for rel_shot, out_name in TARGETS:
        shot_path = os.path.join(REPO_ROOT, rel_shot)
        shot = Image.open(shot_path).convert('RGB')
        sw, sh = shot.size

        # Crop top 16:10 portion if screenshot is taller so aspect ratio looks natural on MacBook Pro
        target_ratio = 16.0 / 10.0
        if (sw / float(sh)) < (target_ratio * 0.92):
            crop_h = int(sw / target_ratio)
            shot = shot.crop((0, 0, sw, min(sh, crop_h)))
            sw, sh = shot.size

        src_pts = [(0, 0), (sw, 0), (sw, sh), (0, sh)]
        coeffs = find_perspective_coeffs(dst_pts, src_pts)
        warped = shot.transform((mw, mh), Image.Transform.PERSPECTIVE, coeffs, resample=Image.Resampling.BICUBIC)
        w_arr = np.array(warped, dtype=np.float32)

        # Blend warped screenshot cleanly onto green chroma area
        mask3 = green_mask[:, :, None].astype(np.float32)
        comp = m_arr.astype(np.float32) * (1.0 - mask3) + w_arr * mask3
        comp_img = Image.fromarray(np.clip(comp, 0, 255).astype(np.uint8), mode='RGB').convert('RGBA')
        comp_img.putalpha(alpha_img)

        if bbox:
            comp_img = comp_img.crop(bbox)

        # Resize to crisp 1100px width (2x retina for 550px Hero slot -> zero blur!)
        comp_img.thumbnail((1100, 1100), Image.Resampling.LANCZOS)
        out_path = os.path.join(OUT_DIR, out_name)
        comp_img.save(out_path, 'WEBP', quality=92, method=6)
        print(f'Rendered {out_path} ({comp_img.size}, {os.path.getsize(out_path) // 1024} KB)')


if __name__ == '__main__':
    render_all()
