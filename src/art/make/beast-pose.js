// 变异兽的动作：参数化的姿态函数。时间和状态进，各块骨头的位置和转角出；不碰网页、不碰游戏状态，烘焙犬群的姿态表和游戏里摆大兽用的是同一份。
//   pose(P, kind, t, state, o)
//     P      骨头表（stamp 出来的 G.userData.parts，或 beast-pack.js 里犬的骨头）。每块骨头要有 userData.p0 / r0（静止姿势）
//     kind   'dog' | 'buffalo' | 'boar' | 'elephant' | 'bear'
//     t      秒。循环动作（walk、trot、run、charge、paw、pant）里是总时间；一次性动作（pounce、halt、ram、rage、hurt、die）里是动作开始后的秒数
//     state  犬：stand trot run pounce die        冲阵兽：stand walk paw charge halt die        攻城兽：stand walk charge ram rage rear hurt die
//     o      { phase 步态走到第几圈（给了就不用 t 算，用来对上真实走过的路：phase = 路程 / STRIDE）, side 倒向哪边 ±1, flinch 0..1 叠加在任何状态上的受击一缩, wide 身子半宽（侧倒后离地多高）}
// 骨头名固定：hips > chest > neck > head（jaw、trunk1..4、earL/R）、tail（tail2）、armL/R > foreL/R、thighL/R > shinL/R。朝 +z。
// 约定：rotation.x 为正 = 往前低头、脚往后摆。
const { sin, cos, PI, min, max, abs, asin, exp } = Math, PI2 = PI * 2;
const ease = x => { const t = min(1, max(0, x)); return t * t * (3 - 2 * t); }, bump = (x, a, b, c) => ease((x - a) / (b - a)) * (1 - ease((x - b) / (c - b))), lerp = (a, b, t) => a + (b - a) * t;
export function reset(P) { for (const k in P) { const o = P[k]; o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); o.scale.set(1, 1, 1); } }
// one foot through one cycle. u: where in the cycle, d: share of it on the ground → [x, lift]; x runs +1 (front) to −1 (back) evenly while planted, so the foot does not slide
const step = (u, d) => { u -= Math.floor(u); if (u < d) return [1 - 2 * u / d, 0]; const w = (u - d) / (1 - d); return [-1 + 2 * w * w * (3 - 2 * w), sin(w * PI)]; };
// when each foot starts its cycle: front left, front right, hind left, hind right
export const GAIT = {
  walk: { off: [.25, .75, 0, .5], duty: .68 },      // one foot at a time, three on the ground: the elephant
  amble: { off: [.1, .6, 0, .5], duty: .62 },       // both legs of one side nearly together: the bear rolls from side to side
  trot: { off: [0, .5, .5, 0], duty: .5 },          // diagonal pairs
  gallop: { off: [.52, .62, 0, .1], duty: .3 },     // hind pair, then front pair, then air
};
/** 每种的步子：A 腿前后摆的半角，lift 抬脚时折多少，rate 每秒几圈（名义值），leg 腿长占髋高的几成（蹲下时身体降多少）。 */
export const SPEC = {
  dog: { trot: [GAIT.trot, .5, 1.25, 2.6], run: [GAIT.gallop, .82, 1.5, 3.1], leg: .8 },
  buffalo: { walk: [GAIT.trot, .34, .8, 1.25], charge: [GAIT.gallop, .62, 1.3, 2.3], leg: .9 },
  boar: { walk: [GAIT.trot, .4, .9, 1.7], charge: [GAIT.gallop, .66, 1.3, 2.8], leg: .9 },
  elephant: { walk: [GAIT.walk, .3, .5, .5], charge: [GAIT.walk, .4, .7, .95], leg: .92 },
  bear: { walk: [GAIT.amble, .42, .85, .62], charge: [GAIT.gallop, .6, 1.2, 1.5], leg: .95 },
};
const LEGS = [['armL', 'foreL'], ['armR', 'foreR'], ['thighL', 'shinL'], ['thighR', 'shinR']];
const rot = (o, x = 0, y = 0, z = 0) => { o.rotation.x += x; o.rotation.y += y; o.rotation.z += z; };
// swing: + is forward; fold: how far the leg is drawn up
const leg = (P, i, swing, fold = 0) => { const h = i > 1; P[LEGS[i][0]].rotation.x += -swing - fold * (h ? .5 : .55); P[LEGS[i][1]].rotation.x += fold * (h ? 1.15 : 1.3); };
function walk(P, [g, A, lift], ph, w = 1) { const sA = sin(A); for (let i = 0; i < 4; i++) { const [x, y] = step(ph + g.off[i], g.duty); leg(P, i, w * asin(x * sA), w * y * lift); } }
// the body has pitched: turn the legs back so that they still stand on the ground
const plumb = (P, front, hind = front) => { for (let i = 0; i < 4; i++) P[LEGS[i][0]].rotation.x -= i > 1 ? hind : front; };
const sink = c => 1 - .5 * (cos(.55 * c) + cos(.75 * c));
function squat(P, c, L, front = 1, hind = 1) { leg(P, 0, 0, c * front); leg(P, 1, 0, c * front); leg(P, 2, 0, c * hind); leg(P, 3, 0, c * hind); P.hips.position.y -= L * sink(c * (front + hind) / 2); }
const tail = (P, x, z) => { rot(P.tail, x, 0, z); if (P.tail2) rot(P.tail2, x * .5, 0, z * 1.4); };
/** 就地侧倒（子弹打死的都这样倒；爆炸才飞，那是游戏的事）。先腿软，再翻到一侧，头最后着地，弹一下。 */
function fall(P, t, dur, o, limp = 1) {
  const H = P.hips.userData.p0.y, W = o.wide ?? H * .3, side = o.side ?? 1, q = ease(t / dur), after = max(0, t - dur), a = side * (1.5 * q * q - .07 * abs(sin(after * 10)) * exp(-after * 7));
  P.hips.rotation.z += a; P.hips.position.y += W + (H - W) * cos(a) - H; P.hips.position.x -= side * H * .35 * q; P.hips.rotation.y += side * .2 * q;
  const k = ease(t / dur * 1.6) * limp; leg(P, 0, .25 * k, .7 * k); leg(P, 1, -.1 * k, .35 * k); leg(P, 2, -.2 * k, .5 * k); leg(P, 3, .15 * k, .8 * k);
  rot(P.neck, .25 * q, side * .45 * ease(t / dur - .25), 0); rot(P.head, .2 * q, side * .3 * ease(t / dur - .4), -side * .3 * q); tail(P, -.3 * q, 0);
}
function flinch(P, k, o) { if (!k) return; const s = o.side ?? 1, H = P.hips.userData.p0.y; P.hips.position.y -= H * .05 * k; rot(P.hips, 0, 0, s * .06 * k); rot(P.chest, -.05 * k, -s * .1 * k, 0); rot(P.neck, -.22 * k, -s * .3 * k, 0); rot(P.head, -.15 * k, -s * .2 * k, s * .2 * k); }

/* ---------- 犬：低头贴地的小跑、扑、侧倒 ---------- */
function dog(P, t, state, o) {
  const H = P.hips.userData.p0.y, G = SPEC.dog, L = H * G.leg;
  if (state === 'stand') { const b = sin(t * 2.2); squat(P, .2, L); rot(P.neck, .3 + .04 * b, .25 * sin(t * 1.1)); rot(P.head, -.1, .2 * sin(t * 1.1 + .5)); tail(P, .15, .1 * sin(t * 2.2)); }
  if (state === 'trot') {                                                                                       // nose to the ground, back level, the tail low: they are following something
    const ph = o.phase ?? t * G.trot[3], s = sin(ph * PI2), c2 = cos(ph * PI2 * 2); walk(P, G.trot, ph); squat(P, .42, L); P.hips.position.y += H * .025 * c2;
    rot(P.hips, .05, .07 * s, .05 * s); rot(P.chest, .1, -.14 * s, 0); rot(P.neck, .62 + .05 * c2, .12 * s); rot(P.head, -.34, 0, -.08 * s); tail(P, .3, .28 * s); }
  if (state === 'run') {                                                                                        // the back folds and opens like a spring
    const ph = o.phase ?? t * G.run[3], s = sin(ph * PI2), c = cos(ph * PI2); walk(P, G.run, ph); squat(P, .3, L); P.hips.position.y += H * (.1 * s);
    rot(P.hips, -.16 * c, 0, 0); rot(P.chest, .3 * c + .05, 0, 0); plumb(P, .14 * c + .05, -.16 * c); rot(P.neck, .4 - .2 * c); rot(P.head, -.25 + .1 * c); tail(P, 1.1 + .25 * c, 0); }
  if (state === 'pounce') {                                                                                     // 0.9 s: gather, fly stretched out, land on the forelegs. The game moves it forward; this is the shape
    const down = bump(t, 0, .2, .34), air = bump(t, .2, .45, .72), u = ease((t - .22) / .46), land = bump(t, .62, .74, .9), up = sin(min(1, max(0, (t - .22) / .46)) * PI);
    squat(P, .9 * down + .5 * land, L, 1, 1 - .5 * land); P.hips.position.y += H * 1.15 * up * (t > .22 ? 1 : 0); const pitch = air * lerp(-.55, .5, u) + .1 * down;
    rot(P.hips, pitch, 0, 0); leg(P, 0, 1.15 * air - pitch * .3, .25 * air); leg(P, 1, 1.0 * air - pitch * .3, .15 * air); leg(P, 2, -1.05 * air * (1 - .5 * u), .1); leg(P, 3, -.9 * air * (1 - .5 * u), .1);
    rot(P.neck, .45 * down - .35 * air + .3 * land); rot(P.head, -.2 * down + .3 * air); if (P.jaw) rot(P.jaw, .5 * air); tail(P, 1.3 * air + .2, 0); }
  if (state === 'die') { const q = ease(t / .7); fall(P, t, .7, o); P.hips.position.z += H * .5 * q * (2 - q); rot(P.hips, 0, (o.side ?? 1) * .5 * q, 0); }      // it was running: it skids as it goes over
}

/* ---------- 冲阵兽：刨地蓄力、低头冲、急停喘气、侧倒 ---------- */
function charger(P, kind, t, state, o) {
  const H = P.hips.userData.p0.y, G = SPEC[kind], L = H * G.leg, boar = kind === 'boar', low = boar ? .32 : .62;
  if (state === 'stand') { const b = sin(t * 1.6); P.hips.position.y += H * .008 * b; rot(P.neck, .12 + .03 * b, .12 * sin(t * .8)); tail(P, 0, .35 * sin(t * 2.4)); }      // every rate is a multiple of 0.8, so 7.854 s is one whole loop (the herd's pose table)
  if (state === 'walk') { const ph = o.phase ?? t * G.walk[3], s = sin(ph * PI2), c2 = cos(ph * PI2 * 2); walk(P, G.walk, ph); P.hips.position.y += H * (.018 * c2 - .02);
    rot(P.hips, 0, .04 * s, .03 * s); rot(P.chest, 0, -.07 * s, 0); rot(P.neck, .22 + .06 * c2, .05 * s); rot(P.head, .08, 0, 0); tail(P, .1, .4 * sin(ph * PI2 + 1)); }
  if (state === 'paw') {                                                                                        // 2 s, the warning the player must be able to see from the playing height: rump down and back, head to the road, one forefoot raking it faster and faster (1.3 → 3.5 scrapes a second), the tail up and lashing
    const k = o.k ?? ease(t / .45) * (.62 + .38 * ease(t / 1.6)), ph = 1.3 * t + .55 * t * t, u = ph - Math.floor(ph), drag = u < .45 ? ease(u / .45) : 1 - ease((u - .45) / .55), up = bump(u, .45, .72, 1), i = (o.side ?? 1) > 0 ? 1 : 0, nod = sin(ph * PI2);
    P.hips.position.z -= H * .2 * k; P.hips.position.y -= L * sink(.7 * k); rot(P.chest, .14 * k, 0, .03 * nod * k); plumb(P, .14 * k, 0);
    leg(P, 2, .3 * k, .7 * k); leg(P, 3, .24 * k, .7 * k); leg(P, 1 - i, .45 * k, 0); leg(P, i, lerp(.8, -.5, drag) * k, (.3 + up) * k);
    rot(P.neck, (low + .28) * k + .07 * nod * k, .08 * sin(ph * PI) * k, 0); rot(P.head, (boar ? .25 : .4) * k + .05 * nod * k, 0, 0); tail(P, 1.7 * k, .5 * sin(t * 13) * k); }
  if (state === 'charge') {                                                                                     // head down and level, the whole back pumping
    const ph = o.phase ?? t * G.charge[3], s = sin(ph * PI2), c = cos(ph * PI2); walk(P, G.charge, ph); P.hips.position.y += H * (.06 * s - .04);
    rot(P.hips, -.1 * c + .04, 0, 0); rot(P.chest, .16 * c + .05, 0, 0); plumb(P, .06 * c + .09, -.1 * c + .04); rot(P.neck, low + .08 - .14 * c, 0, 0); rot(P.head, (boar ? .2 : .38) + .06 * c, 0, 0); tail(P, 1.5 + .2 * c, .1 * s); }
  if (state === 'halt') {                                                                                       // 0–0.6 s: forelegs braced, rump down, sliding. Then standing wide with the head hanging, flanks heaving: the time to shoot
    const br = bump(t, -.1, .12, .75), rest = ease((t - .5) / .5), pant = sin(t * 14) * rest, deep = .5 + .5 * sin(t * 14 - .6);
    P.hips.position.y -= H * (.13 * br + .03 * rest - .012 * pant); P.hips.position.z -= H * .1 * br; rot(P.hips, -.2 * br + .05 * rest, 0, 0); plumb(P, -.2 * br + .05 * rest);
    leg(P, 0, .5 * br + .1 * rest, 0); leg(P, 1, .42 * br + .04 * rest, 0); leg(P, 2, .5 * br, .55 * br); leg(P, 3, .4 * br, .5 * br);
    for (const [a, s] of [['L', -1], ['R', 1]]) { rot(P['arm' + a], 0, 0, s * .1 * rest); rot(P['thigh' + a], 0, 0, s * .06 * rest); }
    P.chest.scale.x = 1 + .06 * pant; rot(P.chest, .03 * pant, 0, 0); rot(P.neck, -.3 * br + (low + .2) * rest + .05 * pant, 0, 0); rot(P.head, .25 * rest + .06 * deep * rest, 0, 0); tail(P, .1, .15 * sin(t * 2) * rest); }
  if (state === 'die') fall(P, t, .9, o);
}

/* ---------- 攻城兽：沉重的四足行走、甩头撞、暴怒（熊人立、象扬鼻）、受击、倒下 ---------- */
const trunk = (P, a, b = a, c = b, d = c, sway = 0) => { rot(P.trunk1, a, 0, sway); rot(P.trunk2, b, 0, sway); rot(P.trunk3, c, 0, sway * 1.3); rot(P.trunk4, d, 0, sway * 1.5); };
const ears = (P, k, flap = 0) => { rot(P.earL, 0, 1.15 * k + flap, 0); rot(P.earR, 0, -1.15 * k - flap, 0); };
function elephant(P, t, state, o) {
  const H = P.hips.userData.p0.y, G = SPEC.elephant, L = H * G.leg;
  const stride = (g, ph, k) => { const s = sin(ph * PI2), c2 = cos(ph * PI2 * 2); walk(P, g, ph); P.hips.position.y += H * (.012 * c2 - .012); rot(P.hips, 0, .03 * s, .035 * s * k); rot(P.chest, 0, -.05 * s, -.02 * s); rot(P.neck, .04 * c2, .05 * s, 0); rot(P.head, .05 * c2 * k, 0, -.04 * s); tail(P, .05, .3 * sin(ph * PI2 + 1)); return [s, c2]; };
  if (state === 'stand') { const b = sin(t * 1.1); P.hips.position.y += H * .004 * b; rot(P.head, .03 * b, .06 * sin(t * .5)); trunk(P, .05 * b, .08 * b, .1, .1, .06 * sin(t * .7)); ears(P, .06, .1 * max(0, sin(t * 1.7))); tail(P, 0, .25 * sin(t * 1.3)); }
  if (state === 'walk') { const ph = o.phase ?? t * G.walk[3], [s, c2] = stride(G.walk, ph, 1); trunk(P, .06 * c2, .1 * c2 + .05, .12 * c2, .1, .1 * s); ears(P, .08, .14 * max(0, sin(ph * PI2 * 2 + 1))); }
  if (state === 'charge') { const ph = o.phase ?? t * G.charge[3], [s, c2] = stride(G.charge, ph, 1.6); rot(P.neck, -.12, 0, 0); rot(P.head, -.1, 0, 0); trunk(P, -.5, -.9, -1.1 + .1 * c2, -1.2, .06 * s); ears(P, .95, .08 * c2); tail(P, 1.2, 0); }   // ears out, trunk rolled up out of the way, tusks first
  if (state === 'ram') {                                                                                        // 1.8 s: head down and to one side, then the tusks come up and across. The blow lands at 0.85 s
    const s = o.side ?? 1, back = bump(t, 0, .55, .8), hit = bump(t, .68, .86, 1.7), go = bump(t, .6, .9, 1.7);
    P.hips.position.z += H * (-.08 * back + .16 * go); P.hips.position.y -= H * .04 * back; rot(P.hips, .05 * back - .05 * hit, 0, 0); plumb(P, .05 * back - .05 * hit);
    leg(P, 0, -.16 * back + .2 * go, .3 * bump(t, .55, .7, .86)); leg(P, 1, -.1 * back + .12 * go, 0); leg(P, 2, .1 * back - .14 * go, 0); leg(P, 3, .1 * back - .14 * go, 0);
    rot(P.neck, .34 * back - .38 * hit, s * (.3 * back - .42 * hit), 0); rot(P.head, .4 * back - .5 * hit, s * (.2 * back - .3 * hit), s * .15 * hit); trunk(P, -.3 * back - .5 * hit, -.7 * back - .9 * hit, -.9 * (back + hit), -1.0 * (back + hit)); ears(P, .5 * back + .9 * hit); tail(P, .9 * hit, 0); }
  if (state === 'rage' || state === 'rear') {                                                                   // 2.6 s: the forefeet leave the ground, the trunk goes up, the ears open; the feet come down at 1.5 s (rear: stays up)
    const hold = state === 'rear', up = hold ? ease(t / .9) : bump(t, 0, .9, 1.5), open = hold ? ease(t / .7) : bump(t, 0, .7, 2.6), slam = hold ? 0 : bump(t, 1.42, 1.56, 2.1), cry = sin(t * 17) * .03 * open;
    P.hips.position.y -= H * (.05 * up + .05 * slam); rot(P.hips, -.36 * up + .05 * slam, 0, 0); plumb(P, 0, -.36 * up + .05 * slam); squat(P, 0, L); leg(P, 2, .12 * up, .3 * up + .25 * slam); leg(P, 3, .12 * up, .3 * up + .25 * slam);
    leg(P, 0, .5 * up, .9 * up); leg(P, 1, .3 * up, .6 * up); rot(P.neck, -.25 * open, 0, 0); rot(P.head, -.3 * open + cry, 0, 0);
    trunk(P, -.75 * open, -.95 * open + cry, -.7 * open, -.35 * open + 2 * cry); ears(P, open, cry * 2); tail(P, 1.3 * open, .2 * sin(t * 9) * open); }
  if (state === 'hurt') { const k = bump(t, -.05, .1, .55); flinch(P, k, o); ears(P, .7 * k); trunk(P, -.3 * k, -.5 * k, -.5 * k, -.4 * k); }
  if (state === 'die') {                                                                                        // 3.4 s: the forelegs give way, it kneels, then goes over; the trunk is the last thing to lie still
    const kn = bump(t, 0, 1.0, 9), q = max(0, t - 1.1); leg(P, 0, .1 * kn, 1.1 * kn * (1 - ease(q / 1.2))); leg(P, 1, .0, 1.25 * kn * (1 - ease(q / 1.2))); rot(P.hips, .2 * kn * (1 - ease(q / 1.2)), 0, 0); plumb(P, 0, .2 * kn * (1 - ease(q / 1.2)));
    P.hips.position.y -= H * .1 * kn * (1 - ease(q / 1.2)); fall(P, q, 1.5, o, .6); const d = ease(q / 1.5); trunk(P, .15 * kn - .4 * d, .2 * kn, .3 * d, .4 * d, -(o.side ?? 1) * .25 * d); ears(P, .3 * kn * (1 - d)); rot(P.head, .25 * kn, 0, 0); }
  if (state !== 'hurt') flinch(P, o.flinch ?? 0, o);
}
function bear(P, t, state, o) {
  const H = P.hips.userData.p0.y, G = SPEC.bear, L = H * G.leg;
  if (state === 'stand') { const b = sin(t * 1.3); P.hips.position.y += H * .006 * b; rot(P.neck, .2 + .03 * b, .3 * sin(t * .55), 0); rot(P.head, .1, .15 * sin(t * .55 + .6), 0); }
  if (state === 'walk') {                                                                                       // the head low and swinging, the hump rolling from one shoulder to the other, the forefeet turned in
    const ph = o.phase ?? t * G.walk[3], s = sin(ph * PI2), c2 = cos(ph * PI2 * 2); walk(P, G.walk, ph); P.hips.position.y += H * (.02 * c2 - .03);
    rot(P.hips, .02, .06 * s, .07 * s); rot(P.chest, .03, -.1 * s, -.09 * s); rot(P.neck, .38 + .05 * c2, .16 * s, 0); rot(P.head, .1, .1 * s, -.06 * s); rot(P.armL, 0, -.18, 0); rot(P.armR, 0, .18, 0); }
  if (state === 'charge') { const ph = o.phase ?? t * G.charge[3], s = sin(ph * PI2), c = cos(ph * PI2); walk(P, G.charge, ph); P.hips.position.y += H * (.07 * s - .04);
    rot(P.hips, -.14 * c, 0, 0); rot(P.chest, .24 * c + .05, 0, 0); plumb(P, .1 * c + .05, -.14 * c); rot(P.neck, .12 - .16 * c, 0, 0); rot(P.head, -.1, 0, 0); rot(P.jaw, .35, 0, 0); }
  if (state === 'ram') {                                                                                        // 1.8 s: half up, one paw back, then paw and head come across together. The blow lands at 0.85 s
    const s = o.side ?? 1, i = s > 0 ? 1 : 0, A = s > 0 ? 'R' : 'L', back = bump(t, 0, .55, .8), hit = bump(t, .68, .86, 1.6), go = bump(t, .6, .9, 1.6), up = bump(t, 0, .6, 1.3);
    P.hips.position.z += H * .14 * go; rot(P.hips, -.42 * up, s * (.25 * back - .3 * hit), 0); plumb(P, 0, -.42 * up); leg(P, 2, 0, .35 * up); leg(P, 3, 0, .35 * up); P.hips.position.y -= L * sink(.35 * up);
    leg(P, i, .9 * back - .5 * hit + .5 * up, .6 * back); rot(P['arm' + A], 0, 0, s * (.7 * back - .5 * hit)); leg(P, 1 - i, .45 * up, .5 * up);
    rot(P.neck, -.2 * back + .3 * hit, -s * (.3 * back - .5 * hit), 0); rot(P.head, -.2 * back + .25 * hit, -s * (.2 * back - .35 * hit), 0); rot(P.jaw, .55 * (back + hit), 0, 0); }
  if (state === 'rage' || state === 'rear') {                                                                   // 2.6 s: up on the hind legs in 0.8 s, arms wide, the roar; down again at 1.9 s with both paws (rear: stays up)
    const hold = state === 'rear', up = hold ? ease(t / .8) : bump(t, 0, .8, 1.95), slam = hold ? 0 : bump(t, 1.86, 2.0, 2.5), roar = hold ? ease((t - .5) / .4) : bump(t, .55, .9, 1.7), sh = sin(t * 19) * .025 * roar;
    rot(P.hips, -1.18 * up + .06 * slam, 0, sh); plumb(P, 0, -1.18 * up + .06 * slam); leg(P, 2, -.1 * up, .5 * up + .2 * slam); leg(P, 3, .12 * up, .4 * up + .2 * slam); P.hips.position.y -= L * (sink(.45 * up) + .1 * slam) - H * .1 * up; P.hips.position.z -= H * .15 * up;
    rot(P.chest, -.12 * up, 0, 0); for (const [a, s, i] of [['L', -1, 0], ['R', 1, 1]]) { leg(P, i, (.75 + .25 * roar) * up, (.7 - .3 * roar) * up + .3 * slam); rot(P['arm' + a], 0, 0, s * (.45 + .45 * roar) * up); }
    rot(P.neck, .5 * up - .5 * roar, 0, 0); rot(P.head, .45 * up - .45 * roar + sh, 0, 0); rot(P.jaw, .75 * roar + .2 * slam, 0, 0); }
  if (state === 'hurt') { const k = bump(t, -.05, .1, .55); flinch(P, k, o); rot(P.jaw, .5 * k, 0, 0); }
  if (state === 'die') { const kn = bump(t, 0, .8, 9), q = max(0, t - .9), keep = 1 - ease(q / 1.1); leg(P, 0, .2 * kn, 1.2 * kn * keep); leg(P, 1, 0, 1.3 * kn * keep); rot(P.hips, .22 * kn * keep, 0, 0); plumb(P, 0, .22 * kn * keep); P.hips.position.y -= H * .12 * kn * keep; rot(P.neck, .3 * kn, 0, 0); rot(P.jaw, .4 * kn, 0, 0); fall(P, q, 1.3, o, .6); }
  if (state !== 'hurt') flinch(P, o.flinch ?? 0, o);
}

export function pose(P, kind, t, state = 'stand', o = {}) { reset(P); if (kind === 'dog') dog(P, t, state, o); else if (kind === 'elephant') elephant(P, t, state, o); else if (kind === 'bear') bear(P, t, state, o); else charger(P, kind, t, state, o); }
/** 一次性动作有多长（秒），以及关键的时刻。循环动作不在这里。 */
export const TIMES = { dog: { pounce: .9, die: .7 }, charger: { paw: 2, halt: 3, die: .9, haltSkid: .6 }, siege: { ram: 1.8, ramHit: .85, rage: 2.6, elephantStomp: 1.5, bearSlam: 1.95, hurt: .55, die: 3.4 } };
/** 一圈步子走多远（米）：phase = 路程 / stride，脚就不滑。legLength 是肩关节离地多高。 */
export const stride = (kind, state, legLength) => { const g = SPEC[kind][state]; return g ? 2 * legLength * sin(g[1]) / g[0].duty : 0; };
/** 给 stamp 出来的大兽装上动作：G.userData.pose(t, state, o)；G.userData.stride.walk / .charge 是一圈步子走多远。 */
export function rig(G) {
  const u = G.userData, P = u.parts, kind = u.at.kind, L = P.hips.userData.p0.y + P.chest.userData.p0.y + P.armL.userData.p0.y;
  u.pose = (t, state = 'walk', o = {}) => pose(P, kind, t, state, { wide: u.at.wide, ...o }); u.stride = { walk: stride(kind, 'walk', L), charge: stride(kind, 'charge', L) }; u.pose(0, 'stand'); return G;
}
