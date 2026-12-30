// 第八街区 · 黄昏的开关和光（C-169、C-183；用户 12-30 同意，C-188 翻成默认）。地址加 ?look=night 退回旧的夜；白昼、上海、东京不受影响。
// 黄昏做在夜的那套画法上（规则按夜算）：灯照常亮，断电就是关电路。主光只照亮立面和斜面，所有画质档都不投影。
// 值的出处：docs/for-review/findings/2026-12-29-art-block8-v1.md 第二节第 2 问、第五节。颜色是起点，强度是对着渲染出来的图调的。
// 第二版（ART-320）：第一版整条街发紫（朝上的面吃了一半暖色主光）。改成朝上的面几乎不吃主光，天光的蓝从源头减（sky #8d93b0 → #8d8f98），灯池放回五成，小队自己带的灯压到四成半。
import { layout as L } from '../shared/layout.js';
import { DAY } from './day.js';

const Q = new URLSearchParams(globalThis.location?.search ?? ''), num = (k, v) => (Q.has(k) ? +Q.get(k) : v);      // 调光用：?hemi=1.5&sunk=2.4&ex=1.3 不用重新打包就能比
// 只有游戏页（开始页看得见）默认是黄昏：素材台、废墟和外观试验页的 #start 是藏着的，它们自己摆夜的光，要看黄昏加 ?look=nd1。
const GAME = globalThis.document?.getElementById('start')?.hidden === false, LOOK = Q.get('look');
export const ND1 = !L.free && !DAY && (LOOK === 'nd1' || (GAME && LOOK !== 'night'));
/** main.js 的 NIGHT 换成这一组（名字相同）。sky / soil：天光的上和下；sun：主光。 */
export const ND1_SKY = { bg: '#1b2532', fog: '#1b2532', sky: '#8d8f98', soil: '#4a4652', hemi: num('hemi', 2.5), sun: '#ffbf94', sunK: num('sunk', 1.8), ex: num('ex', 1.32), fogK: 0.0014 };
/** 主光从哪来：镜头的左后方，西南偏南，仰角 14 度（+x 东，+z 南）。 */
export const ND1_SUN = [-187, 73, 223];
/** 着色器里的数（look.js 用）。ink：墙外压到的青黑；from、to：天光和主光从街区边缘外几米起压、到几米压完（墙在 15 米处；灯不压，闸口的灯池留着）；keep：压完剩多少；off：断电的街坊剩多少天光（亮着的是 1.55）；flat：朝上的面去掉多少主光（朝上的面是冷的，不吃暖光；留一半整条街就发紫）；lamp：烘好的灯池压到几成（黄昏的地面比夜里亮得多，灯不压就比受光的米白还亮）；dyn：会动的灯（小队带的灯、车灯、开火的闪光）压到几成，小队灯池的中心要比受光的米白暗一档。 */
export const ND1_OUT = { ink: 'vec3(.0210,.0300,.0510)', from: '16.', to: '42.', keep: num('keep', 0.5).toFixed(3), off: num('off', 0.6).toFixed(3), flat: num('flat', 0.9).toFixed(3), lamp: num('lamp', 0.5).toFixed(3), dyn: num('dyn', 0.45).toFixed(3) };
