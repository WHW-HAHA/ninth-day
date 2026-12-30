# 弹药排图 · 主页军械页用。C-213。标杆是铁砧 v5（C-174）；用户 12-30：「弹药也重新建模」「装甲单位要突出厚重感」。
# 规格单 docs/design/ninth-day/specs/human-units/armour-v1.md 第 4 节（尺寸按「真实尺寸」）、第 9 节第 12、14 条。
# 八件，全是真实尺寸、同一比例（米）：坦克炮弹、霰弹、连枷火箭、牧犬导弹、直升机火箭、小队火箭弹、航弹、掀开盖的钢弹药箱；另放一只铁砧的负重轮给尺度。
# 排法：长的都朝左前方平行躺着，越大越靠后越高、数量越少（火箭 1、航弹 1、导弹 1、小队火箭弹 2、直升机火箭 3）；右边一组竖的和方的：两发立着的炮弹、弹药箱、负重轮。
# 重量靠：弹体粗、头钝（弹尖是平的）；翼短而厚（最薄 2.4 厘米）；粗的弹身上只有接缝箍和吊耳；托架是整块的厚钢，不用细杆。
# 颜色：弹身深灰和军绿隔着排，弹头一截哑光白占弹长两成，药筒旧黄铜。不发光；没有型号、国别字、厂商标、旗徽，箱上只有「08」。
# 坐标：镜头正对 +z（az = 0，光和墙都跟着镜头转，所以和坦克是同一套光）；排图自己的斜向在 A、Q 两个方向里。
# 环境变量：CLAY=1 白模；FOCUS=部件名 只拍这一件（特写）。
import __main__
import math
import os

import bpy
from mathutils import Matrix, Vector

META = {'scale': 1.0, 'view': {'az': 0, 'el': 15}, 'fine': {'dust_k': 0, 'edge': .004, 'bevel': 1}}      # 弹药小，倒角照写的宽度（0.4 到 1 厘米）；室内库存，不蒙浮土
SET = {'az': 0, 'el': 8.5, 'margin': 1.38, 'lift': .1}
BACK = {'far': 26}                                                               # 墙退远 10 米：东西小、镜头近，墙不退远就只看得见墙脚，隔离墩也会顶在箱子后面
FILL = {'dusk': .33, 'night': .68}                                               # 墙退远后街灯照得少，只照墙的那盏补光加一点，墙回到坦克图的亮度（ART-650 的范围）
FEW = {'steel': 'gun', 'glass': 'gun', 'pitch': 'gun', 'iron': 'greyDark', 'mark': 'tip'}      # 只在导出 glb 时：很小的件并到相近的材质，少一批绘制；渲染的图不受影响                                          # 带背景的机位：东西比车矮，镜头比车高 3 度，才看得进箱子；同样 75 毫米
YAW = math.radians(28)                                                           # 弹轴和画面的夹角：和镜头方向差 62 度（规矩是至少 35 度）
A = Vector((-math.cos(YAW), 0, math.sin(YAW)))                                   # 弹头朝的方向：左前
Q = Vector((math.sin(YAW), 0, math.cos(YAW)))                                    # 一排一排往镜头来的方向
UP = Vector((0, 1, 0))
WHITE = .2                                                                       # 白头占弹长多少
SIZE = {'shell': (1.1, .16), 'canister': (.8, .16), 'rocket': (3.0, .30), 'missile': (1.6, .18), 'dart': (1.4, .07), 'bazooka': (.9, .10), 'bomb': (2.2, .45)}


def at(s, t, y=0):
    """排图上的一点：s 沿弹轴往弹头，t 往镜头，y 高。"""
    return A * s + Q * t + UP * y


class Round:
    """一发弹的局部坐标：h 从弹尾往弹头量，r 离轴多远。"""
    def __init__(self, k, kind, tail, ax=A, roll=0):
        self.k, self.kind, self.o, self.ax = k, kind, Vector(tail), Vector(ax).normalized()
        self.L, self.R = SIZE[kind][0], SIZE[kind][1] / 2
        u = UP if abs(self.ax.y) < .9 else Q
        self.u = (Matrix.Rotation(roll, 3, self.ax) @ (u - self.ax * u.dot(self.ax))).normalized()
        self.w = self.ax.cross(self.u)

    def p(self, h, r, a=0):
        return self.o + self.ax * h + (self.u * math.cos(a) + self.w * math.sin(a)) * r

    def turn(self, prof, mat, n=56, open_=False, name=None):
        return self.k.lathe(self.o, self.ax, prof, mat, n, 25, name or self.kind, open_=open_)

    def nose(self, shape, mat, tip=.03, fuze='gun'):
        """弹头：shape 是 [(半径, 离弹尖多远)…]，从后往前。后面 WHITE 一截是白的；最前面 tip 米是一只平头的钢引信。"""
        L, cut = self.L, self.L * WHITE
        prof = [(r, L - d) for r, d in shape]

        def r_at(h):
            for (r0, h0), (r1, h1) in zip(prof, prof[1:]):
                if h0 <= h <= h1:
                    return r0 + (r1 - r0) * (h - h0) / max(1e-9, h1 - h0)
            return prof[-1][0]
        inside = lambda a, b: [(r_at(a), a)] + [(r, h) for r, h in prof if a + 1e-6 < h < b - 1e-6] + [(r_at(b), b)]
        if prof[0][1] < L - cut - 1e-6:
            self.turn(inside(prof[0][1], L - cut), mat)
        self.turn(inside(L - cut, L - tip), 'tip')
        r = r_at(L - tip)
        self.turn([(r * .94, L - tip - .001), (r * .9, L - .006), (r * .9 - .006, L)], fuze, 32, name='fuze')

    def collar(self, h, w, r, mat='greyDark', lift=.008):
        """接缝箍：比弹身高出不到一厘米的一圈。"""
        self.turn([(r, h - .002), (r + lift, h + lift * .7), (r + lift, h + w - lift * .7), (r, h + w + .002)], mat, name='collar')

    def fins(self, pts, thick, n=4, a0=math.pi / 4, mat='greyDark', bevel=.006):
        """一圈厚翼：pts 是 [(h, r)…]，thick 翼厚。"""
        for i in range(n):
            a = a0 + i / n * math.tau
            side = (-self.u * math.sin(a) + self.w * math.cos(a)) * thick
            self.k.prism([self.p(h, r, a) - side / 2 for h, r in pts], side, mat, bevel, 'fin')

    def nozzle(self, r, depth, mat='gun'):
        """喷口：一圈厚的唇，里面是收进去的黑喇叭。"""
        self.turn([(r * .5, depth), (r * .8, .004), (r * .84, 0), (r, 0), (r, .05)], mat, 40, True, 'nozzle')
        self.turn([(r * .56, depth * .8), (0, depth * .8)], 'pitch', 24, name='throat')


# ---------- 七种弹 ----------
def shell(k, tail, ax=A, roll=0):
    """坦克炮弹 1.1 × 0.16：药筒粗、几乎和弹体一样粗，弹丸钝头。"""
    r = Round(k, 'shell', tail, ax, roll)
    case(r, .6)
    r.turn([(.07, .62), (.07, .79)], 'greyDark', name='shell.body')
    for h in (.695, .735):
        r.collar(h, .022, .07, 'steel', .004)
    r.nose([(.07, .31), (.07, .2), (.068, .15), (.062, .1), (.052, .05), (.043, .018), (.038, 0)], 'greyDark', .03)


def case(r, top):
    """旧黄铜药筒：底缘、退壳槽、筒身、收口、压在弹丸上的一圈卷边。top 是筒身多高。"""
    R = r.R
    r.turn([(R * .3, .004), (R - .006, .0), (R, .006), (R, .02), (R - .012, .026), (R - .012, .04), (R - .002, .052), (R - .004, top), (R - .009, top + .035), (R - .011, top + .06), (R - .008, top + .063), (R - .008, top + .078), (R - .013, top + .08)], 'brass', name='case')
    r.turn([(R * .3, -.001), (R * .3, .01)], 'gun', 24, name='primer')


def canister(k, tail, ax=UP):
    """霰弹 0.8 × 0.16：同一只药筒，上面是平头的罐，罐身一圈竖的开裂槽。"""
    r = Round(k, 'canister', tail, ax)
    case(r, .37)
    r.turn([(.066, .4), (.066, .47), (.073, .476), (.073, .64)], 'green', name='can')
    for i in range(12):
        a = i / 12 * math.tau
        side = (-r.u * math.sin(a) + r.w * math.cos(a)) * .006
        k.prism([r.p(h, q, a) - side / 2 for h, q in ((.5, .07), (.5, .0738), (.62, .0738), (.62, .07))], side, 'pitch', 0, 'slit')
    r.turn([(.073, .64), (.073, .776), (.077, .78), (.077, .794), (.071, .8), (.062, .8), (.062, .79), (0, .79)], 'tip', open_=True, name='can.top')
    r.turn([(.022, .785), (.022, .796), (.016, .8)], 'gun', 24, name='plug')


def rocket(k, tail, ax=A):
    """连枷火箭 3.0 × 0.30：粗身钝头，四片短厚的尾翼（翼展是弹径 1.6 倍），一道白环。"""
    r = Round(k, 'rocket', tail, ax)
    R = r.R
    r.nozzle(R * .8, .16)
    r.turn([(R * .8, .04), (R, .09), (R, .1), (R, 2.4)], 'greyDark', 72, True)
    for h, w in ((.62, .06), (1.5, .05), (2.3, .06)):
        r.collar(h, w, R, 'gun', .009)
    r.turn([(R, 1.998), (R + .003, 2.0), (R + .003, 2.12), (R, 2.122)], 'tip', 72, name='ring')
    r.nose([(R, .6), (R, .36), (R * .975, .27), (R * .9, .175), (R * .76, .09), (R * .58, .03), (R * .5, 0)], 'greyDark', .045)
    r.fins([(.1, R - .02), (.1, .24), (.36, .24), (.54, R - .02)], .04)
    lugs(r, (.9, 1.8), .05)


def missile(k, tail, ax=A):
    """牧犬导弹 1.6 × 0.18：弹身中段四片厚翼，尾部四片小舵，头上一只深色的观察窗。"""
    r = Round(k, 'missile', tail, ax)
    R = r.R
    r.nozzle(R * .78, .1)
    r.turn([(R * .78, .04), (R, .07), (R, 1.28)], 'green', 64, True)
    for h, w in ((.3, .035), (1.04, .05)):
        r.collar(h, w, R, 'greyDark', .007)
    r.nose([(R, .32), (R, .19), (R * .96, .13), (R * .86, .075), (R * .72, .03), (R * .62, 0)], 'green', .03, 'glass')
    r.fins([(.52, R - .02), (.56, .215), (.8, .215), (.98, R - .02)], .03, mat='greyDark')
    r.fins([(.08, R - .02), (.08, .15), (.2, .15), (.26, R - .02)], .026, mat='greyDark')


def dart(k, tail, ax=A):
    """直升机火箭 1.4 × 0.07：没有翼的细镖。"""
    r = Round(k, 'dart', tail, ax)
    R = r.R
    r.nozzle(R * .86, .05)
    r.turn([(R * .86, .02), (R, .035), (R, 1.12)], 'greyDark', 32, True)
    r.collar(.16, .03, R, 'steel', .003)
    r.collar(.98, .03, R, 'steel', .003)
    r.nose([(R, .28), (R, .1), (R * .92, .06), (R * .75, .02), (R * .62, 0)], 'greyDark', .02)


def bazooka(k, tail, ax=A):
    """小队火箭弹 0.9 × 0.10：弹头比弹身粗一圈，尾上四片短翼不超过弹头的粗细。"""
    r = Round(k, 'bazooka', tail, ax)
    R = r.R
    r.nozzle(.03, .04)
    r.turn([(.03, .02), (.034, .03), (.034, .5)], 'greyDark', 32, True, 'motor')
    r.collar(.34, .03, .034, 'steel', .004)
    r.turn([(.034, .44), (.044, .5), (R - .003, .53), (R, .535), (R, .72)], 'green', 48)
    r.nose([(R, .18), (R, .1), (R * .94, .065), (R * .8, .028), (R * .64, .006), (R * .58, 0)], 'green', .02)
    r.fins([(.03, .025), (.03, .06), (.13, .06), (.19, .025)], .024, bevel=.003)


def bomb(k, tail, ax=A):
    """航弹 2.2 × 0.45：最粗的一件，钝头，尾巴一圈方环翼。"""
    r = Round(k, 'bomb', tail, ax)
    R = r.R
    r.turn([(.06, .03), (.09, .04), (.1, .1), (.15, .4), (R * .9, .66), (R * .985, .78), (R, .88), (R, 1.76)], 'green', 80, name='bomb')
    for h, w in ((.86, .07), (1.62, .06)):
        r.collar(h, w, R, 'greyDark', .009)
    r.nose([(R, .44), (R * .995, .32), (R * .96, .22), (R * .88, .13), (R * .74, .055), (R * .57, .012), (R * .5, 0)], 'green', .04)
    # 方环翼：四块厚板围成一圈（外沿和弹身一样粗），四片斜撑接到弹尾
    e, c = R * 1.0, .036
    for i in range(4):
        a = i / 4 * math.tau
        u, w = r.u * math.cos(a) + r.w * math.sin(a), -r.u * math.sin(a) + r.w * math.cos(a)
        o = r.o
        k.prism([o + u * e + w * (e - .001), o + u * e - w * (e - .001), o + u * (e - c) - w * (e - c - .001), o + u * (e - c) + w * (e - c - .001)], r.ax * .24, 'greyDark', .005, 'fin.ring')
    r.fins([(.03, .06), (.03, e * 1.36), (.2, e * 1.36), (.52, .17)], .036)
    r.turn([(.07, .012), (.078, .018), (.078, .04)], 'gun', 32, name='tail.plug')
    lugs(r, (1.0, 1.38), .07)


def lugs(r, hs, w):
    """吊耳：弹背上两只厚的耳座，各带一只环。"""
    for h in hs:
        c = r.p(h, r.R - .005)
        r.k.wedge([c + r.ax * i * (w if y else w * 1.5) + r.w * j * w * .5 + r.u * y for i in (-1, 1) for j in (-1, 1) for y in (0, .035)], 'gun', .005, 'lug')
        r.k.pipe([c + r.ax * i * w * .55 + r.u * y for i, y in ((-1, .02), (-1, .085), (1, .085), (1, .02))], .012, 'steel', .03, 10, 'lug.eye')


# ---------- 托架、箱子、负重轮 ----------
def cradle(k, c, r, base=.0, half=None, thick=.12, mat='gun'):
    """一道整块的钢托：c 是弹轴在这里的位置，r 弹的半径。顶上一个圆弧的窝，下面往外撇，一直到 base 高。"""
    c = Vector(c)
    half = half or r * 1.05
    arc = [(math.sin(a) * (r + .004), -math.cos(a) * (r + .004)) for a in (math.radians(d) for d in range(-54, 55, 9))]
    lip = arc[0][1]
    y0 = base - c.y
    pts = [(-half * 1.25, y0), (-half, lip), *arc, (half, lip), (half * 1.25, y0)]
    k.prism([c + Q * x + UP * y - A * thick / 2 for x, y in pts], A * thick, mat, .008, 'cradle')
    k.wedge([c + Q * i * (half * 1.25 + .05) + A * j * (thick / 2 + .05) + UP * (y0 + y) for i in (-1, 1) for j in (-1, 1) for y in (0, .035)], mat, .006, 'cradle.foot')


BOX = (1.36, .78, .46, .17, .05)                                                 # 长、宽、箱身高、箱盖厚、壁厚


def crate(k, s, t, turn=0, lift=.09):
    """钢弹药箱：0.05 厚的箱壁，八只包铁的箱角，两道垫木一样的钢脚；盖子往后掀，里面躺三发坦克炮弹。白漆带从箱盖一直包到前脸，盖顶占 27%。"""
    L, W, H, T, th = BOX
    c = at(s, t)
    m = Matrix.Rotation(turn, 3, 'Y')
    a, q = m @ A, m @ Q                                                          # 箱子自己的长向和朝镜头的方向
    f = lambda x, y, z: c + a * x + UP * (y + lift) + q * z
    slab = lambda x0, x1, y0, y1, z0, z1, mat='green', b=.006, name='box': k.wedge([f(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], mat, b, name)
    l, w = L / 2, W / 2
    k.part('box')
    front = k.plate([f(l, 0, w), f(-l, 0, w), f(-l, H, w), f(l, H, w)], -q * th, 'green', .008, name='box.front')
    k.plate([f(l, 0, -w), f(-l, 0, -w), f(-l, H, -w), f(l, H, -w)], q * th, 'green', .008, name='box.back')
    for i in (-1, 1):
        k.plate([f(i * l, 0, w - th), f(i * l, 0, -w + th), f(i * l, H, -w + th), f(i * l, H, w - th)], -a * i * th, 'green', .008, name='box.end')
        k.pipe([f(i * l, H * .62, -.13), f(i * (l + .06), H * .62, -.13), f(i * (l + .06), H * .62, .13), f(i * l, H * .62, .13)], .016, 'steel', .03, 10, 'box.grip')
        slab(i * l * .62 - .07, i * l * .62 + .07, -lift, 0, -w - .01, w + .01, 'gun', .01, 'box.skid')
        for z in (-1, 1):                                                        # 箱角包铁：上下各一只，比箱壁凸出 1.4 厘米
            for y0, y1 in ((-.014, .13), (H - .13, H)):
                g, e = .15, .014
                pts = [(i * (l + e), z * (w + e)), (i * (l + e), z * (w - g)), (i * (l - .004), z * (w - g)), (i * (l - .004), z * (w - .004)), (i * (l - g), z * (w - .004)), (i * (l - g), z * (w + e))]
                k.prism([f(x, y0, zz) for x, zz in pts], UP * (y1 - y0), 'iron', .005, 'box.corner')
                k.bolts([f(i * (l - g * .55), (y0 + y1) / 2, z * (w + e))], q * z, .026, .02)
    slab(-l + .02, l - .02, 0, th, -w + .02, w - .02, 'greenDark', 0, 'box.floor')
    bw = L * .27                                                                 # 白漆带的宽：占箱盖顶面 27%
    k.band(front, f(.2, H / 2, w), -a, UP, bw, H)
    k.number(front, '08', f(-.3, H / 2 - .005, w), -a, UP, .25)
    for x in (.46, -.06):                                                        # 搭扣
        slab(x - .035, x + .035, H - .12, H - .004, w - .01, w + .026, 'gun', .005, 'box.latch')
    # 里面：两道带窝的托板，三发炮弹，弹尖朝左
    y = H - .02
    slab(-l + th, l - th, H - .19, H - .15, -w + th, w - th, 'pitch', 0, 'box.dark')
    for x in (-.34, .3):
        slab(x - .04, x + .04, th, y - .04, -w + th, w - th, 'greyDark', .006, 'box.rack')
    for i in (-1, 0, 1):
        shell(k, f(-.55, y, i * .215), a, roll=.4 * i)
    # 箱盖：一只浅盘，绕后沿掀开 108 度
    k.part('lid', f(0, H, -w), 'box')
    ang = math.radians(108)
    hu, hq = UP * math.cos(ang) - q * math.sin(ang), q * math.cos(ang) + UP * math.sin(ang)      # 盖子自己的「上」和「往前」
    g = lambda x, y, z: f(0, H, -w) + a * x + hu * (y + .004) + hq * z
    lslab = lambda x0, x1, y0, y1, z0, z1, mat='green', b=.006, name='lid': k.wedge([g(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)], mat, b, name)
    top = k.plate([g(l, T, 0), g(-l, T, 0), g(-l, T, W), g(l, T, W)], -hu * th, 'green', .008, name='lid.top')
    for i in (-1, 1):
        lslab(i * l, i * (l - th), 0, T - th, 0, W, name='lid.end')
        lslab(-l + th, l - th, 0, T - th, *((0, th) if i < 0 else (W - th, W)), name='lid.rim')
        for z0, z1 in ((-.014, .15), (W - .15, W + .014)):
            lslab(i * (l + .014), i * (l - .14), T - .12, T + .014, z0, z1, 'iron', .006, 'lid.corner')
        lslab(i * .3 - .03, i * .3 + .03, T - th - .034, T - th + .002, th, W - th, 'greenDark', .005, 'lid.rib')
        lslab(i * .42 - .06, i * .42 + .06, -.05, .06, -.03, .012, 'gun', .006, 'lid.hinge')
    k.pipe([f(-l + .02, H - .004, -w - .008), f(l - .02, H - .004, -w - .008)], .02, 'gun', 0, 12, 'lid.pin')      # 一根通长的合页轴，封住盖和箱身之间的缝
    k.band(top, g(.2, T, W / 2), a, hq, bw, W)
    yi = T - th - .008                                                            # 里衬比盖板的里面低 8 毫米：齐平会互相闪（C-213 第二遍的特写里看见一片细条纹）
    inner = k.plate([g(l - th, yi, th), g(-l + th, yi, th), g(-l + th, yi, W - th), g(l - th, yi, W - th)], hu * .016, 'greenDark', .001, name='lid.in')
    k.number(inner, '08', g(0, T - th, W * .52), -a, hq, .3)


def roadwheel(k, c, face):
    """铁砧的一只负重轮（和 anvil.py 同一条轮廓，乘铁砧的缩放 0.866：直径 0.69、宽 0.65），立着，两块楔木挡住。只给尺度。"""
    k.part('wheel')
    face = Vector(face).normalized()
    side = UP.cross(face).normalized()
    g = .866
    r, o = .38 * g, Vector(c) + UP * .4 * g
    b = o - face * .37 * g
    k.lathe(b, face, [(r, 0), (r, .74 * g), (r * .86, .76 * g), (r * .8, .66 * g), (r * .42, .62 * g), (r * .38, .78 * g), (r * .22, .82 * g), (0, .82 * g)], 'greenDark', 64, 15, 'wheel')
    k.lathe(b - face * .01, face, [(r - .01, 0), (r + .006, .004), (r + .017, .016), (r + .017, .61), (r + .006, .622), (r - .01, .626)], 'rubber', 64, name='tyre')
    k.bolts([b + face * .64 * g + (UP * math.sin(a) + side * math.cos(a)) * r * .6 for a in (j / 6 * math.tau + .4 for j in range(6))], face, .05, .05)
    for i in (-1, 1):
        k.wedge([Vector(c) + side * i * x + face * z + UP * y for z in (-.2, .2) for x, y in ((.17, 0), (.42, 0), (.42, .05), (.3, .18), (.25, .09))], 'gun', .008, 'chock')


def build(k):
    if k.flat:
        full = k.mat
        k.mat = lambda n: full(FEW.get(n, n))
    k.part('stand')
    # 后排：火箭高高架着；中排：航弹贴地；前排：导弹、直升机火箭、小队火箭弹
    ry, by, my = .86, .335, .3
    for s in (-.3, 1.3):
        cradle(k, at(s, -1.05, ry), .15, thick=.16, half=.2)
    k.wedge([at(s, -1.05 + i * .09, y) for s in (-.3, 1.3) for i in (-1, 1) for y in (.05, .23)], 'gun', .01, 'cradle.beam')      # 两只托连成一座架
    for s in (-.02, .86):
        cradle(k, at(s, -.28, by), .225, thick=.16)
    for s in (.14, 1.0):
        cradle(k, at(s, .42, my), .09, thick=.1, half=.13)
    rocket(k.part('rocket'), at(-1.08, -1.05, ry))
    bomb(k.part('bomb'), at(-.78, -.28, by))
    missile(k.part('missile'), at(-.2, .42, my))
    k.part('stand')
    low = lambda s, t, w, h: k.wedge([at(s + i * .05, t + j * (w / 2 + (.03 if not y else 0)), y) for i in (-1, 1) for j in (-1, 1) for y in (0, h)], 'gun', .008, 'rail')
    for s in (.55, 1.4):
        low(s, .96, .42, .2)
    for s in (.4, .9):
        low(s, 1.5, .34, .1)
    k.part('dart')
    for i in (-1, 0, 1):
        dart(k, at(.34 + (.0, .06, .0)[i], .96 + i * .125, .235))
    k.part('bazooka')
    for i in (-1, 1):
        bazooka(k, at(.26 + i * .05, 1.5 + i * .085, .15))
    shell(k.part('shell'), at(-.72, .5), UP)
    canister(k.part('canister'), at(-.72, .92))
    crate(k, -1.9, .35, 0)
    roadwheel(k, at(-3.56, -.45), Vector((.42, 0, 1)))
    stage()
    if os.environ.get('CLAY'):
        k.clay()
    if os.environ.get('FOCUS'):
        focus(k, os.environ['FOCUS'].split('+'))


def stage():
    """本文件自己的机位：只改灯光台这一次运行里的取景（stage.py 没动），光、墙、焦距都是原来的。"""
    if hasattr(__main__, 'SCENE'):
        __main__.SCENE.update(SET)
        __main__.WALL.update(BACK)
        for n, v in FILL.items():
            c = __main__.LIGHT[n]
            c['wall'] = (c['wall'][0], v)


def focus(k, names):
    """特写：只留这几件，镜头按它们取景，落到地上。"""
    keep = [k.parts[n][0] for n in names]
    for o in list(k.objs):
        if o.parent not in keep:
            k.objs.remove(o)
            o.hide_render = True
    bpy.context.view_layer.update()
    k.root.location.z = -min((o.matrix_world @ v.co).z for o in k.objs for v in o.data.vertices)      # 没有托架，放到地上
