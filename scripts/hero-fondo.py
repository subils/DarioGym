# Fondo de la foto del hero, como la referencia: la foto conserva su fondo de estudio (más oscuro que
# el panel) alrededor del modelo, y ese fondo se funde con el gris del panel (#dadada = 218) con un
# degradado ancho y suave hacia los lados y hacia arriba. Sin vora recta ni «cuadrado» (orden del
# dueño, 2026-11-27). La persona no se toca: la foto original queda intacta en el centro; solo se
# añade lienzo alrededor (lados y arriba) en el que el fondo pasa poco a poco al gris del panel.
#
# Uso: python3 scripts/hero-fondo.py <foto> <alpha.png> <salida.jpg>
#   (alpha.png sale de scripts/hero-mascara.swift)
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

src, alpha_p, out_p = sys.argv[1:4]
PANEL = 218.0
SIDE = 300  # lienzo añadido a cada lado (px de la foto): ahí el fondo se funde con el panel
TOP = 260   # lienzo añadido arriba: en pantallas poco panorámicas la foto no llega arriba
RAMP_IN = 120  # el degradado empieza ya un poco dentro de la foto, solo sobre el fondo

im = np.asarray(Image.open(src).convert("RGB")).astype(np.float64)
a = np.asarray(Image.open(alpha_p).convert("L")).astype(np.float64) / 255
a = gaussian_filter(a, 1.2)
H, W, _ = im.shape
lum = im.mean(axis=2)

# Luz del fondo a gran escala, sin la persona (media ponderada solo sobre fondo «seguro»)
bgw = np.clip(1 - a * 1.6, 0, 1)
smooth = gaussian_filter(lum * bgw, 60) / (gaussian_filter(bgw, 60) + 1e-6)

# Lienzo nuevo: el fondo suave se prolonga hacia fuera (valor del borde) ...
Hn, Wn = H + TOP, W + 2 * SIDE
field = np.pad(smooth, ((TOP, 0), (SIDE, SIDE)), mode="edge")

# ... y se lleva al gris del panel con un degradado suave (smoothstep), más ancho que la máscara CSS
def ramp(d, length):
    t = np.clip(d / length, 0, 1)
    return t * t * (3 - 2 * t)

xx = np.arange(Wn)[None, :]
yy = np.arange(Hn)[:, None]
dx = np.minimum(xx, Wn - 1 - xx)            # distancia al borde lateral del lienzo
fx = ramp(dx, SIDE + RAMP_IN)               # 0 en el borde → 1 ya dentro de la foto
fy = ramp(yy.astype(float), TOP + RAMP_IN)  # 0 arriba del todo → 1 ya dentro de la foto
F = fx * fy
target = PANEL + (field - PANEL) * F        # fondo deseado en todo el lienzo

# Foto original en su sitio; en su zona de fondo se aplica el mismo degradado (solo cerca de los
# bordes, donde F < 1), conservando su grano. La persona (alpha) no cambia.
# La textura del fondo original (manchas + grano) se apaga hacia sus bordes: si no, el cambio de
# textura dibuja la vora del rectángulo aunque el tono coincida.
fine = lum - gaussian_filter(lum, 1.5)
grain = float(np.std(fine[bgw > 0.99]))     # grano fino del fondo original
out = np.empty((Hn, Wn, 3))
out[:] = target[..., None]
rng = np.random.default_rng(7)
out += rng.normal(0, grain, (Hn, Wn))[..., None]
yi = np.arange(H)[:, None].astype(float); xi = np.arange(W)[None, :].astype(float)
G = ramp(np.minimum(np.minimum(xi, W - 1 - xi), yi), 220)  # 0 en la vora de la foto → 1 dentro
tex = (lum - smooth) * G + fine * (1 - G)   # textura: la de la foto dentro, solo grano en la vora
bg = target[TOP:, SIDE:SIDE + W] + tex
inner = im + ((bg - lum) * (1 - a))[..., None]
out[TOP:, SIDE:SIDE + W] = inner

Image.fromarray(np.clip(out, 0, 255).round().astype(np.uint8)).save(out_p, quality=90)
print(f"{Wn}x{Hn}  (foto {W}x{H} + {SIDE} px por lado y {TOP} arriba)",
      "fondo junto al modelo", round(float(smooth[H // 2, 40]), 1), "→ borde", PANEL)
