# Dev tool: generates the 6 original 48x48 figures as text grids (the grids themselves are the source of truth
# once written; edit them by hand freely). Run: python3 scripts/gen_sprites.py src/sprites/original [preview.png]
import sys, math
N = 48
OUT = '#1a1420'

def shade(h, f):
    r, g, b = [int(h[i:i+2], 16) for i in (1, 3, 5)]
    if f >= 0: r, g, b = [round(v + (255 - v) * f) for v in (r, g, b)]
    else: r, g, b = [round(v * (1 + f)) for v in (r, g, b)]
    return '#%02x%02x%02x' % (r, g, b)

# family -> (keys base/shade/highlight)
FAM = {'skin': 'SDL', 'hair': 'HIJ', 'c1': 'TUV', 'c2': 'PQR', 'fx': 'FGK'}

class Canvas:
    def __init__(s): s.g = [[None]*N for _ in range(N)]; s.eyes = []
    def px(s, x, y, fam):
        if 0 <= x < N and 0 <= y < N: s.g[y][x] = fam
    def rect(s, x0, y0, x1, y1, fam):
        for y in range(y0, y1+1):
            for x in range(x0, x1+1): s.px(x, y, fam)
    def ell(s, cx, cy, rx, ry, fam):
        for y in range(N):
            for x in range(N):
                if ((x-cx)/(rx+.5))**2 + ((y-cy)/(ry+.5))**2 <= 1: s.px(x, y, fam)
    def line(s, x0, y0, x1, y1, fam, t=1):
        n = max(abs(x1-x0), abs(y1-y0), 1)
        for i in range(n+1):
            x = round(x0 + (x1-x0)*i/n); y = round(y0 + (y1-y0)*i/n)
            for dx in range(t):
                for dy in range(t): s.px(x+dx, y+dy, fam)
    def eye(s, x, y): s.eyes.append((x, y))

    def render(s):
        # 1) tones: highlight where up/left neighbour is empty or another family; shade where down/right is.
        out = [['_']*N for _ in range(N)]
        def f(x, y):
            return s.g[y][x] if 0 <= x < N and 0 <= y < N else None
        for y in range(N):
            for x in range(N):
                fam = s.g[y][x]
                if not fam: continue
                k = FAM[fam]
                hi = f(x, y-1) != fam or f(x-1, y) != fam
                lo = f(x, y+1) != fam or f(x+1, y) != fam
                out[y][x] = k[2] if hi and not lo else k[1] if lo and not hi else k[0]
        # 2) 1px outline around the silhouette (4-neighbourhood)
        for y in range(N):
            for x in range(N):
                if s.g[y][x] is None and any(f(x+dx, y+dy) for dx, dy in ((1,0),(-1,0),(0,1),(0,-1))):
                    out[y][x] = 'O'
        for x, y in s.eyes: out[y][x] = 'E'
        return [''.join(r) for r in out]

def head(c, cx, cy, hair_top=True, w=5):
    c.ell(cx, cy, w, w, 'skin')
    if hair_top:
        c.ell(cx, cy-3, w, w-3, 'hair'); c.rect(cx-w, cy-2, cx+w, cy-2, 'hair')
    c.eye(cx-2, cy+1); c.eye(cx+2, cy+1)

def reforco():
    c = Canvas()
    c.rect(14, 19, 33, 33, 'c1')                      # broad torso
    c.rect(7, 20, 13, 31, 'c1'); c.rect(34, 20, 40, 31, 'c1')   # heavy arms
    c.ell(9, 34, 3, 3, 'skin'); c.ell(38, 34, 3, 3, 'skin')     # big fists
    c.rect(15, 34, 23, 42, 'c2'); c.rect(25, 34, 32, 42, 'c2')  # short legs
    c.rect(14, 41, 23, 43, 'hair'); c.rect(25, 41, 33, 43, 'hair')
    head(c, 24, 12, w=6)
    for x in (19, 22, 25, 28): c.rect(x, 4, x+1, 6, 'hair')       # spiky hair
    c.rect(20, 17, 28, 18, 'skin')
    for x, y in ((9, 38), (11, 39), (37, 38), (39, 39), (7, 37), (41, 37)): c.px(x, y, 'fx')
    return c

def transformacao():
    c = Canvas()
    c.rect(19, 17, 26, 30, 'c1')
    c.rect(16, 18, 18, 28, 'c1'); c.rect(27, 18, 29, 28, 'c1')
    c.rect(16, 29, 18, 30, 'skin'); c.rect(27, 29, 29, 30, 'skin')
    c.rect(20, 31, 23, 42, 'c2'); c.rect(25, 31, 28, 42, 'c2')
    c.rect(19, 41, 23, 43, 'hair'); c.rect(25, 41, 29, 43, 'hair')
    head(c, 22, 11, w=5)
    c.line(14, 7, 18, 5, 'hair', 2)                                # wild fringe
    for i in range(0, 17):                                          # long wavy tail / scarf
        x = 28 + i; y = 21 + round(3.2*math.sin(i/2.1))
        c.rect(x, y, x, y+2, 'fx')
    for x, y in ((40, 14), (44, 29), (36, 32)): c.px(x, y, 'fx')    # sparks
    return c

def conjuracao():
    c = Canvas()
    for y in range(18, 44):                                         # robe widening to the floor
        half = 5 + (y-18)*5//25
        c.rect(19-half, y, 19+half, y, 'c1')
    c.rect(14, 22, 24, 23, 'c2')                                    # belt
    c.rect(22, 24, 32, 26, 'c1'); c.rect(31, 24, 33, 26, 'skin')   # extended arm
    head(c, 19, 12, w=5)
    c.ell(39, 20, 5, 5, 'fx')                                       # materialised orb
    for i, y in enumerate(range(27, 42, 3)):                        # hanging chain
        c.ell(39 + (i % 2), y, 1, 1, 'fx') if False else c.rect(38 + (i % 2), y, 39 + (i % 2), y+1, 'c2')
    return c

def especializacao():
    c = Canvas()
    for y in range(7, 18):                                          # pointed hood
        half = 1 + (y-7)*5//10
        c.rect(24-half, y, 24+half, y, 'c1')
    c.rect(18, 18, 30, 43, 'c1')                                    # long straight coat
    c.rect(22, 18, 26, 43, 'c2')                                    # centre panel
    c.rect(15, 19, 17, 36, 'c1'); c.rect(31, 19, 33, 36, 'c1')      # sleeves hang
    c.rect(21, 11, 27, 15, 'skin'); c.eye(22, 13); c.eye(26, 13)   # face in hood
    for dx in range(-7, 8):                                         # halo ring above the hood
        for sy in (-1, 1):
            c.px(24+dx, 4 + round(sy*1.2*math.sqrt(max(0, 1-(dx/7.)**2))), 'fx')
    for x, y in ((8, 24), (39, 30), (9, 36)):                       # floating diamonds
        c.rect(x, y-1, x, y+1, 'fx'); c.rect(x-1, y, x+1, y, 'fx')
    return c

def manipulacao():
    c = Canvas()
    c.rect(19, 19, 28, 32, 'c1')
    c.line(19, 21, 9, 11, 'c1', 3); c.line(28, 21, 38, 11, 'c1', 3) # raised arms
    c.ell(8, 9, 2, 2, 'skin'); c.ell(40, 9, 2, 2, 'skin')           # hands
    c.rect(20, 33, 23, 42, 'c2'); c.rect(25, 33, 28, 42, 'c2')
    c.rect(19, 41, 23, 43, 'hair'); c.rect(25, 41, 29, 43, 'hair')
    head(c, 24, 13, w=5)
    c.line(8, 12, 7, 36, 'fx'); c.line(40, 12, 41, 36, 'fx')        # strings
    for cx in (7, 41):                                              # small puppets at the end
        c.ell(cx, 39, 2, 2, 'fx'); c.rect(cx-1, 41, cx+1, 43, 'fx')
    return c

def emissao():
    c = Canvas()
    c.rect(15, 18, 24, 31, 'c1')                                    # leaning torso
    c.rect(24, 21, 32, 24, 'c1'); c.rect(31, 21, 34, 24, 'skin')   # arm thrust forward
    c.rect(10, 20, 14, 28, 'c1')                                    # rear arm
    c.line(17, 32, 11, 38, 'c2', 5); c.line(22, 32, 27, 38, 'c2', 5)  # wide stance
    c.rect(8, 41, 14, 43, 'hair'); c.rect(25, 41, 31, 43, 'hair')
    head(c, 19, 12, w=5)
    c.ell(40, 22, 5, 5, 'fx')                                       # detached aura orb
    c.rect(36, 22, 36, 22, None) if False else None
    c.px(46, 22, 'fx'); c.px(45, 20, 'fx'); c.px(45, 24, 'fx')       # trail
    return c

CATS = {
    'reforco':        ('R1', reforco,        '#4cc26a', '#9be8ae'),
    'transformacao':  ('T1', transformacao,  '#a07cf5', '#cdb9ff'),
    'conjuracao':     ('C1', conjuracao,     '#f0646a', '#ffb0b3'),
    'especializacao': ('S1', especializacao, '#4fb6e8', '#a9dcf5'),
    'manipulacao':    ('M1', manipulacao,    '#e8873a', '#f7c394'),
    'emissao':        ('E1', emissao,        '#f2c744', '#ffe28a'),
}
SKIN, HAIR, C2 = '#f0c8a0', '#3b2a4a', '#4a3f66'

def palette(c1, fx):
    p = {'O': OUT, 'E': OUT, '_': None}
    for fam, base in (('skin', SKIN), ('hair', HAIR), ('c1', c1), ('c2', C2), ('fx', fx)):
        k = FAM[fam]
        p[k[0]] = base; p[k[1]] = shade(base, -.28); p[k[2]] = shade(base, .25)
    return p

if __name__ == '__main__':
    outdir = sys.argv[1]
    previews = []
    for key, (code, fn, c1, fx) in CATS.items():
        c = fn(); f1 = c.render()
        blank = '_' * N
        f2 = [blank] + f1[:-1]                                     # idle bob: 1px down
        assert f1[-1] == blank, key
        pal = palette(c1, fx)
        used = set(''.join(f1)) - {'_'}
        name = f'{key}_{code[0].lower()}1'
        body = f"// ORIGINAL 48x48 figure for the {key} category (provisional art, no relation to existing characters).\n"
        body += "// Generated shapes, kept as plain text grids. Keys: O outline | S/D/L skin | H/I/J hair | T/U/V main | P/Q/R secondary | F/G/K effect | E eyes | _ transparent\n"
        body += "export const palette = {\n" + ''.join(f"  {k}: {'null' if v is None else repr(v)},\n" for k, v in pal.items()) + "}\n\n"
        body += "export const frames = [\n" + ''.join("  [\n" + ''.join(f"    '{r}',\n" for r in fr) + "  ],\n" for fr in (f1, f2)) + "]\n"
        open(f'{outdir}/{name}.js', 'w').write(body)
        previews.append((f1, pal))
    if len(sys.argv) > 2:
        from PIL import Image
        S = 6
        img = Image.new('RGB', (N*S*3, N*S*2), '#101114')
        for i, (g, pal) in enumerate(previews):
            ox, oy = (i % 3)*N*S, (i // 3)*N*S
            for y, row in enumerate(g):
                for x, ch in enumerate(row):
                    col = pal.get(ch)
                    if col:
                        img.paste(col, (ox+x*S, oy+y*S, ox+x*S+S, oy+y*S+S))
        img.save(sys.argv[2])
