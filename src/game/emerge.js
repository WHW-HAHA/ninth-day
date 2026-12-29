// An elite or a beast does not appear out of nothing (GDD C.37): it gets up from among the crowd outside the wall. How far it is still below the ground, s seconds after it set out; 0 once it stands. The bodies round it hide the feet.
const HIGH = { dog: 1.1, charger: 2.6, brute: 3.4, spitter: 2.4, boss: 15, siege: 10 };
export const emerge = (type, s) => { const h = HIGH[type] ?? 3, k = 1 - s / (0.8 + h * 0.16); return k > 0 ? -h * k * k : 0; };
