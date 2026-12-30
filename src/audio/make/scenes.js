// Background sounds, samples for the owner to choose from (C-278). Two directions: a = only the place itself; b = the same place, quieter, over a low held sound that tightens and loosens. Not used by the game yet.
// LAYERS and CUES are parameter files like assets/params/sound.*.json (read by ../synth.js). SCENES says what runs, how loud (LUFS at the loudspeaker, before the volume slider), where, and when.
const N = (filter, f0, q, gain, am, o) => ({ type: 'noise', filter, f0, q, gain, ...(am ? { am: { rate: am[0], depth: am[1], sharp: am[2] ?? 1 } } : {}), ...o });
const T = (f0, gain, wave = 'sine', am, low) => ({ type: 'tone', wave, f0, gain, vary: 0, ...(am ? { am: { rate: am[0], depth: am[1], sharp: am[2] ?? 1 } } : {}), ...(low ? { filter: { type: 'lowpass', f0: low } } : {}) });
const S = (f0, gain, low, am) => T(f0, gain, 'sawtooth', am, low);
const loop = (id, name, layers, o) => ({ id, name, level: 0.6, length: 16, rate: 16000, loop: true, layers, ...o }), tilt = l => (l.type === 'tone' ? { ...l, gain: +(l.gain * (l.f0 / 130) ** 0.95).toFixed(3), ...(l.filter ? { filter: { ...l.filter, f0: Math.round(l.filter.f0 * 1.4) } } : {}) } : l), held = (id, name, layers) => loop(id, name, layers.map(tilt), { rate: 8000 }), cue = (id, name, length, layers, o) => ({ id, name, level: 0.7, length, rate: 16000, carry: 120, pitch: 0.04, layers, ...o });
const HALL = { mix: 0.55, time: 2.8, low: 1500, echoes: [[0.09, 0.5], [0.17, 0.4], [0.31, 0.25]] }, YARD = { mix: 0.5, time: 2, low: 1000, echoes: [[0.14, 0.5], [0.29, 0.3]] }, ROOM = { mix: 0.25, time: 0.45, low: 1600 };
const steps = (n, gap, seed) => Array.from({ length: n }, (_, i) => [+(i * gap + ((i * 37 + seed * 11) % 7) * 0.012).toFixed(3), 0.6 + ((i * 53 + seed) % 5) * 0.09]);

export const LAYERS = [
  /* the place itself: a and b */
  loop('amb_room', '指挥室：通风、机柜、变压器', [N('lowpass', 420, 0.7, 0.5), { type: 'hum', f0: 100, harmonics: 5, fall: 1.1, gain: 0.1 }, N('bandpass', 880, 1, 0.13, [0.125, 0.35])], { tail: ROOM }),
  loop('amb_wall', '装甲墙外的风', [N('lowpass', 170, 0.7, 0.55, [0.125, 0.7, 1.4]), N('bandpass', 340, 2.5, 0.3, [0.0625, 0.85]), N('bandpass', 620, 5, 0.13, [0.1875, 0.9, 1.5])], { tail: { mix: 0.35, time: 1.6, low: 900 } }),
  loop('amb_hall', '地下大厂房', [N('lowpass', 300, 0.7, 0.45), N('bandpass', 520, 0.8, 0.2, [0.125, 0.25]), { type: 'pulses', rate: 1.5, f0: 140, decay: 0.16, grit: 0.5, wobble: 0.4, uneven: 0.08, gain: 0.3 }], { tail: { mix: 0.6, time: 2.6, low: 1400 } }),
  loop('amb_gen', '发电机（录音）', [{ type: 'sample', id: 'gen', gain: 1 }], { length: 2 }),
  loop('amb_mass', '成千上万的脚步，从墙外传来', [{ type: 'grains', count: 2600, span: 16, f0: 90, f1: 420, short: 0.04, long: 0.12, gain: 0.55 }, N('lowpass', 110, 0.7, 0.5, [0.125, 0.4]), { type: 'moans', count: 40, short: 1.5, long: 3.5, f0: 48, f1: 90, throat: [260, 480], mouth: [600, 900], bend: 0.3, rough: 0.35, gain: 0.5 }], { tail: { mix: 0.4, time: 1.2, low: 700 } }),
  loop('amb_claw', '指甲和身体刮着钢板', [{ type: 'grains', count: 520, span: 16, f0: 420, f1: 1500, short: 0.04, long: 0.17, gain: 0.5 }, { type: 'pulses', rate: 2.25, f0: 105, decay: 0.12, grit: 0.6, wobble: 0.9, uneven: 0.8, gain: 0.5 }], { tail: { mix: 0.45, time: 0.9, low: 1100 } }),
  loop('amb_ground', '地面在抖', [N('lowpass', 75, 0.8, 0.8, [0.25, 0.55]), N('bandpass', 135, 2, 0.35, [0.125, 0.6])], {}),
  loop('amb_fire', '余火', [{ type: 'grains', count: 420, span: 16, f0: 900, f1: 3600, short: 0.002, long: 0.009, gain: 0.5 }, N('lowpass', 260, 0.7, 0.3, [0.3125, 0.6])], {}),
  loop('amb_empty', '没有电的屋子，风穿过去', [N('bandpass', 250, 4, 0.5, [0.0625, 0.85]), N('bandpass', 405, 5, 0.3, [0.125, 0.9, 1.3]), N('lowpass', 120, 0.7, 0.4)], { tail: { mix: 0.5, time: 1.8, low: 900 } }),
  /* the low held sound: only b. Everything sits on C, like the chord of `dawn`; whole cycles in 16 s, so it joins up */
  // Every one of them has something between 200 and 500 Hz: a tablet's loudspeaker gives next to nothing below that.
  held('low_home', '长音 · 主页', [T(65.4375, 0.4), T(65.5625, 0.28), S(98.125, 0.16, 520, [0.0625, 0.5]), T(130.875, 0.2, 'triangle', [0.125, 0.5]), T(196.25, 0.2, 'triangle', [0.0625, 0.7]), T(294.375, 0.1, 'sine', [0.125, 0.7]), T(392.5, 0.05, 'sine', [0.0625, 0.8])]),
  held('low_works', '长音 · 产线，跟传送带同一个八秒', [S(49.0625, 0.3, 300), T(98.125, 0.35, 'triangle', [0.125, 0.75, 2]), T(147.1875, 0.1), T(196.25, 0.24, 'triangle', [0.125, 0.9, 3]), T(294.375, 0.11, 'triangle', [0.125, 0.9, 3])]),
  held('low_muster', '长音 · 集结', [T(65.4375, 0.4), T(130.875, 0.2, 'triangle'), T(196.25, 0.14, 'triangle'), T(277.25, 0.08, 'sine', [0.0625, 0.9]), T(65.4375, 0.36, 'triangle', [0.25, 0.92, 3], 300), S(130.875, 0.42, 600, [0.25, 0.95, 4])]),
  held('low_assault', '长音 · 来袭', [S(65.4375, 0.35, 520), T(69.3125, 0.24, 'triangle'), T(130.875, 0.16, 'triangle'), T(261.75, 0.1, 'triangle'), T(277.25, 0.09, 'triangle'), S(98.125, 0.95, 650, [1, 0.95, 3]), N('lowpass', 95, 0.7, 0.3, [1, 0.9, 3])]),
  held('low_lull', '长音 · 两波之间', [T(65.4375, 0.4), T(65.5, 0.22), T(98.125, 0.3, 'triangle', [0.125, 0.4]), T(196.25, 0.2, 'triangle', [0.0625, 0.7]), T(294.375, 0.08, 'sine', [0.0625, 0.8])]),
  held('low_critical', '长音 · 告急', [S(65.4375, 0.3, 620), S(69.3125, 0.28, 620), T(92.5, 0.2, 'triangle'), T(185, 0.14, 'triangle'), T(277.25, 0.13, 'triangle'), T(370, 0.07, 'triangle'), S(130.875, 1.1, 760, [2, 0.95, 4])]),
  held('low_boss', '长音 · 首领', [T(32.75, 0.55), T(46.25, 0.4, 'triangle'), S(65.4375, 0.28, 400), S(92.5, 0.3, 520), T(185, 0.18, 'triangle', [0.125, 0.7]), T(370, 0.08, 'triangle', [0.125, 0.8]), S(46.25, 1, 420, [0.25, 0.95, 5])]),
  held('low_dawn', '长音 · 天亮', [T(65.4375, 0.32), T(98.125, 0.26, 'triangle'), T(130.875, 0.22, 'triangle', [0.0625, 0.4]), T(196.25, 0.22, 'triangle', [0.125, 0.4]), T(261.75, 0.18, 'triangle', [0.0625, 0.7]), T(392.5, 0.1, 'sine', [0.125, 0.8]), T(523.5, 0.04, 'sine', [0.0625, 0.9])]),
  held('low_lost', '长音 · 失守', [T(32.75, 0.45), T(49.0625, 0.4, 'triangle'), T(65.4375, 0.24), T(65.1875, 0.24), T(130.625, 0.22, 'triangle', [0.0625, 0.8]), T(196.25, 0.16, 'triangle', [0.125, 0.8]), T(293.75, 0.08, 'sine', [0.0625, 0.9])]),
];
const tap = (a, dec, f, g, o) => ({ ...N('bandpass', f, 0.9, g), attack: a, decay: dec, ...o });
export const CUES = [
  cue('q_thud', '很远的炮', 2.6, [{ type: 'tone', f0: 60, f1: 38, sweep: 0.5, attack: 0.012, decay: 1.2, gain: 0.8 }, { type: 'noise', filter: 'lowpass', f0: 280, f1: 90, sweep: 0.8, attack: 0.01, decay: 1, gain: 0.6 }], { variants: 2, tail: { mix: 0.5, time: 2.4, low: 420, echoes: [[0.31, 0.4], [0.55, 0.25]] } }),
  cue('q_teletype', '电传打字机', 2.2, [tap(0.001, 0.02, 2100, 0.5, { repeat: steps(15, 0.12, 3) }), tap(0.001, 0.03, 700, 0.4, { repeat: steps(15, 0.12, 3) })], { tail: ROOM }),
  cue('q_relay', '继电器', 0.4, [tap(0.001, 0.008, 2300, 0.6, { repeat: [[0], [0.085, 0.6]] }), { type: 'tone', f0: 640, f1: 420, attack: 0.001, decay: 0.03, gain: 0.3, repeat: [[0], [0.085, 0.6]] }], { variants: 2, tail: ROOM }),
  cue('q_boots', '几个人走过去', 3.4, [{ ...N('lowpass', 520, 0.7, 0.7), f1: 160, sweep: 0.05, attack: 0.003, decay: 0.09, repeat: [...steps(6, 0.53, 1), ...steps(5, 0.56, 4).map(([t, a]) => [t + 0.21, a * 0.7])] }, tap(0.002, 0.045, 1500, 0.22, { repeat: steps(6, 0.53, 1) }), { type: 'metal', f0: 1250, decay: 0.07, gain: 0.05, repeat: [[0.3], [1.4], [2.5]] }], { variants: 2, tail: { mix: 0.3, time: 0.9, low: 1200 } }),
  cue('q_clank', '钢件落位', 2.6, [{ type: 'metal', f0: 185, decay: 1.4, gain: 0.45 }, { type: 'tone', f0: 125, f1: 70, sweep: 0.08, attack: 0.001, decay: 0.16, gain: 0.7 }, tap(0.001, 0.035, 1500, 0.35)], { variants: 2, tail: HALL }),
  cue('q_air', '气动放气', 1.2, [{ ...N('bandpass', 2100, 0.7, 0.6), f1: 1100, sweep: 0.8, attack: 0.02, hold: 0.22, decay: 0.55 }], { tail: HALL }),
  cue('q_drip', '滴水', 0.6, [{ type: 'tone', f0: 900, f1: 1500, sweep: 0.03, attack: 0.001, decay: 0.05, gain: 0.7 }], { variants: 3, pitch: 0.12, tail: { mix: 0.5, time: 1.1, low: 2200 } }),
  cue('q_hammer', '有人在敲钢板，修东西', 3.2, [{ type: 'metal', f0: 540, decay: 0.32, gain: 0.45, repeat: [[0], [0.61, 0.8], [1.19, 0.95], [2.2, 0.7]] }, tap(0.001, 0.03, 1100, 0.4, { repeat: [[0], [0.61, 0.8], [1.19, 0.95], [2.2, 0.7]] })], { tail: YARD }),
  cue('q_glass', '窗玻璃跟着响', 1.2, [{ type: 'grains', count: 46, span: 0.9, f0: 1700, f1: 3000, short: 0.015, long: 0.05, ping: true, gain: 0.6 }], { variants: 2, tail: YARD }),
  cue('q_paper', '纸一页一页被翻过去', 3, [{ ...N('bandpass', 2100, 0.5, 0.5), f1: 3000, sweep: 0.2, attack: 0.09, decay: 0.2, repeat: [[0], [0.72, 0.8], [1.44, 0.9], [2.16, 0.75]] }, { type: 'grains', count: 18, span: 0.22, f0: 1500, f1: 3600, short: 0.002, long: 0.006, gain: 0.3, repeat: [[0.02], [0.74, 0.8], [1.46, 0.9], [2.18, 0.75]] }], { tail: { mix: 0.4, time: 1.3, low: 2000 } }),
  /* recordings */
  cue('q_belt', '传送带走一步（录音）', 2.6, [{ type: 'sample', id: 'belt', gain: 0.8 }], { tail: HALL }),
  cue('q_press', '液压合拢（录音）', 2.7, [{ type: 'sample', id: 'press', gain: 0.8 }], { tail: HALL }),
  cue('q_crane', '吊车（录音）', 2.9, [{ type: 'sample', id: 'crane', gain: 0.8 }], { tail: HALL }),
  cue('q_weld', '远处焊接（录音）', 1.9, [{ type: 'sample', id: 'weld', gain: 0.8 }], { tail: HALL }),
  cue('q_gate', '铁门在风里（录音）', 2.5, [{ type: 'sample', id: 'gate', gain: 0.8 }], { tail: YARD }),
  cue('q_bang', '铁皮撞一下（录音）', 1.6, [{ type: 'sample', id: 'bang', gain: 0.8 }], { tail: YARD }),
  cue('q_groan', '巨闸受力，慢慢变形（录音放慢）', 4.8, [{ type: 'sample', id: 'gate', rate: 0.5, gain: 0.8 }, { type: 'sample', id: 'bang', rate: 0.55, at: 1.1, gain: 0.5 }], { tail: { mix: 0.5, time: 2.4, low: 700 } }),
];

/* A bed: [id, LUFS, { fc: low-pass, wide: played twice, left and right, from two places in the loop }]. `was`: a loop the game has already, at the loudness it has today; a match runs those itself. A cue: [second, id, LUFS of its loudest 0.4 s, { d: metres, only for how dull it is; pan; rate }]. thick: what hordeBed() gets. */
const W = { wide: true }, SKY = [['rain', 'was'], ['place_block8_night', 'was']], NIGHT = (rain = 1) => [['rain', 'was', { g: rain }], ['place_block8_night', 'was']];
export const PERIOD = 32, B = { bed: -6, cue: -4, rain: 0.7 };           // in b the place steps back by this much
export const SCENES = {
  home: { name: '主页', low: ['low_home', -28], beds: [['amb_room', -34, W], ['amb_wall', -34, W], ['amb_gen', -41, { fc: 420 }]],
    cues: [[2.5, 'q_thud', -31, { d: 40, pan: -0.5 }], [6.5, 'q_relay', -37, { pan: 0.4 }], [9, 'q_teletype', -36, { d: 10, pan: 0.6 }], [14.5, 'q_gate', -36, { d: 90, pan: -0.7 }], [19, 'q_thud', -33, { d: 60, pan: 0.3 }], [21.5, 'q_boots', -35, { d: 14, pan: -0.3 }], [26.5, 'q_relay', -38, { pan: 0.4 }], [28.6, 'q_thud', -35, { d: 80, pan: -0.1 }]] },
  works: { name: '产线页', low: ['low_works', -29], beds: [['amb_hall', -34, W], ['amb_gen', -40, { fc: 500 }]],     // eight seconds a step: the belt walks, stands, one thing is done
    cues: [0, 8, 16, 24].flatMap(t => [[t + 0.2, 'q_belt', -30, { d: 12 }], [t + 2.65, 'q_clank', -31, { d: 25, pan: 0.1 }], [t + 3.1, 'q_air', -35, { d: 20, pan: -0.2 }]]).concat([[4.2, 'q_press', -32, { d: 22, pan: -0.5 }], [12, 'q_weld', -35, { d: 55, pan: 0.7 }], [14, 'q_weld', -36, { d: 55, pan: 0.7 }], [19.8, 'q_crane', -32, { d: 28, pan: 0.4 }], [22.6, 'q_clank', -33, { d: 45, pan: 0.5 }], [28, 'q_press', -33, { d: 30, pan: -0.5 }], [30.2, 'q_weld', -37, { d: 60, pan: 0.7 }]]) },
  muster: { name: '集结', thick: 0.06, low: ['low_muster', -26.5], beds: [...NIGHT(), ['amb_wall', -32, W], ['amb_mass', -37, { fc: 260 }]],
    cues: [[1.5, 'q_boots', -30, { d: 14, pan: 0.5 }], [6, 'q_thud', -28, { d: 40, pan: -0.6 }], [10.5, 'q_gate', -32, { d: 50, pan: -0.4 }], [15, 'q_thud', -30, { d: 60, pan: 0.2 }], [18, 'q_hammer', -33, { d: 45, pan: 0.7 }], [23, 'q_boots', -32, { d: 25, pan: -0.5 }], [26.5, 'q_thud', -27, { d: 35, pan: -0.3 }], [29.5, 'q_bang', -33, { d: 70, pan: 0.4 }]] },
  assault: { name: '尸潮来袭', thick: 0.6, low: ['low_assault', -24.5], beds: [...NIGHT(), ['horde', 'was'], ['amb_mass', -27.5, { fc: 520, wide: true }]],
    cues: [[2, 'horde_cry', -29, { d: 30, pan: -0.6 }], [5, 'q_bang', -29, { d: 45, pan: 0.5 }], [9.5, 'horde_cry', -30, { d: 40, pan: 0.4 }], [12, 'q_thud', -27, { d: 30, pan: -0.2 }], [16.5, 'q_bang', -29, { d: 45, pan: -0.5 }], [19.5, 'horde_cry', -29, { d: 30, pan: 0.8 }], [23, 'q_groan', -30, { d: 50, pan: 0.2 }], [29, 'horde_cry', -30, { d: 45, pan: -0.3 }]] },
  lull: { name: '两波之间', thick: 0.03, low: ['low_lull', -28], beds: [...NIGHT(), ['amb_wall', -34, W], ['amb_fire', -35, { pan: 0.4 }]],
    cues: [[2, 'q_boots', -31, { d: 12, pan: -0.4 }], [6.5, 'q_drip', -34, { d: 8, pan: 0.5 }], [8.2, 'q_drip', -36, { d: 8, pan: 0.5 }], [11, 'q_hammer', -32, { d: 40, pan: 0.6 }], [17, 'q_gate', -32, { d: 45, pan: -0.6 }], [20.5, 'q_drip', -35, { d: 8, pan: 0.5 }], [23, 'q_thud', -32, { d: 70, pan: -0.2 }], [27, 'q_boots', -34, { d: 28, pan: 0.3 }]] },
  critical: { name: '中枢告急', thick: 0.9, low: ['low_critical', -23], beds: [...NIGHT(), ['horde', 'was'], ['amb_mass', -27, { fc: 700, wide: true }], ['amb_claw', -29.5, W]],
    cues: [[1, 'q_groan', -25, { d: 25, pan: -0.3 }], [6, 'q_bang', -26, { d: 22, pan: 0.5 }], [8, 'q_relay', -30, { pan: -0.2 }], [8.4, 'q_relay', -31, { pan: -0.2 }], [9.1, 'q_relay', -32, { pan: -0.2 }], [12, 'horde_cry', -27, { d: 18, pan: 0.6 }], [16, 'q_groan', -25, { d: 25, pan: 0.4 }], [20.5, 'q_bang', -26, { d: 22, pan: -0.6 }], [23, 'horde_cry', -27, { d: 18, pan: -0.5 }], [25, 'q_relay', -30, { pan: -0.2 }], [25.6, 'q_relay', -32, { pan: -0.2 }], [28, 'q_bang', -25, { d: 20, pan: 0.2 }]] },
  boss: { name: '首领现身', thick: 0.25, low: ['low_boss', -23.5], beds: [...NIGHT(0.5), ['horde', 'was'], ['amb_ground', -27]],      // everything else holds its breath; the ground does not
    cues: [0, 4, 8, 12, 16, 20, 24, 28].flatMap((t, i) => [[t + 0.3, 'boss_step', -23 - (i % 2), { d: 45, pan: 0.2 }], [t + 0.62, 'q_glass', -34 - (i % 3), { d: 10, pan: i % 2 ? -0.6 : 0.6 }]]).concat([[6, 'q_groan', -29, { d: 60, pan: -0.5 }], [21.8, 'q_groan', -30, { d: 60, pan: 0.5 }]]) },
  dawn: { name: '天亮守住了', thick: 0, low: ['low_dawn', -26], beds: [['rain', 'was', { g: 0.3 }], ['amb_wall', -33, W], ['amb_fire', -33, { pan: -0.4 }], ['amb_gen', -36, { fc: 900, pan: 0.3 }]],
    cues: [[1.5, 'q_drip', -33, { d: 6, pan: 0.5 }], [4, 'q_boots', -29, { d: 10, pan: -0.3 }], [8, 'q_hammer', -29, { d: 25, pan: 0.6 }], [13, 'q_drip', -34, { d: 6, pan: 0.5 }], [14.2, 'q_drip', -33, { d: 6, pan: -0.3 }], [16.5, 'q_clank', -32, { d: 50, pan: -0.6 }], [20, 'q_hammer', -30, { d: 25, pan: 0.6 }], [25, 'q_boots', -31, { d: 18, pan: 0.4 }], [29.5, 'q_drip', -34, { d: 6, pan: 0.5 }]] },
  lost: { name: '失守', thick: 0.1, low: ['low_lost', -26.5], beds: [['rain', 'was', { g: 0.45 }], ['amb_empty', -30, W], ['amb_mass', -34, { fc: 300 }]],
    cues: [[2, 'q_paper', -31, { d: 8, pan: -0.4 }], [7.5, 'q_bang', -32, { d: 60, pan: 0.6 }], [11, 'q_paper', -32, { d: 10, pan: 0.3 }], [17, 'q_gate', -31, { d: 40, pan: 0.7 }], [21, 'q_paper', -31, { d: 8, pan: -0.5 }], [26.5, 'q_paper', -33, { d: 14, pan: 0.1 }]] },
};
