// What the jeep and the carrier leave on the street (GDD C.36): the ammunition crates with the circle one has to stand in, and the round of shelter about a carrier.
// Everything comes from the match state (state.crates, players[].kind), so it is there however late somebody joins.
import { Kit } from '../art/kit.js';
import { C } from '../art/tokens.js';
import { slab } from '../art/make/arsenal-kit.js';
import { ammoBox } from '../art/make/ammo-kit.js';
import { stamp } from './kit.js';
import * as THREE from 'three';
import { CRATE, UNITS, DT } from '../shared/constants.js';
import { groundY } from './world.js';
import { DUST } from './fx.js';
import { RING, ARC } from './guides.js';
import { DAY } from './day.js';

const AMBER = [1.1, 0.55, 0.12], PALE = [0.42, 0.52, 0.58], PI = Math.PI, { min, max, hypot } = Math;
/** An open steel box of shells and a closed one beside it (src/art/make/ammo-kit.js, the same as on the jeep's bed): larger than life, or nobody would find them from up there. */
export function shape(day = DAY) {
  const k = new Kit(); k.shadow(0.1, 0, 1.9, 1.35, 0.6); k.push(-0.35, 0, 0.1, 0.12); ammoBox(k, 0, 0, 0, 1.4, { open: true, at: -0.12 }); if (!day) { slab(k, 'glowS', C.arsLamp, 0.5, 0.75, -0.46, 0.4, 0.09, 0.12, 'ulf'); k.halo(C.arsLamp, 0.6, 0.5, 0.85, -0.4, 0.9, 0.004); } k.pop();
  k.push(1.12, 0, 0.35, 1.25); ammoBox(k, 0, 0, 0, 1.05); k.pop(); return { ...k.done('hard'), mat: 'clean' };
}

export function createCrates(scene, { fx }) {
  const proto = shape(), pool = [], live = new Map(), root = new THREE.Group(); scene.add(root);
  const take = () => { const G = pool.pop() ?? stamp(proto); G.traverse(o => { o.castShadow = false; }); root.add(G); return G; }, drop = id => { const o = live.get(id); o.G.removeFromParent(); pool.push(o.G); live.delete(id); };
  return {
    frame(dt, t, state, units, me, focus, R) {
      const far = fx.whole(), mine = state.players[me], u = units[me], list = state.crates ?? [];
      for (const id of live.keys()) if (!list.some(o => o.id === id)) drop(id);
      for (const o of list) {
        const near = Math.abs(o.x - focus.x) < R * 1.9 + 8 && Math.abs(o.z - focus.z) < R * 1.5 + 8; let q = live.get(o.id); if (!near || far) { if (q) drop(o.id); continue; }
        if (!q) { live.set(o.id, q = { G: take(), t }); q.G.position.set(o.x, groundY(o.x, o.z), o.z); q.G.rotation.y = o.id * 2.4; if ((o.until - state.tick) * DT > CRATE.last - 1) for (let i = 0; i < fx.some(6); i++) { const a = i * 1.05; fx.put(DUST, o.x, 0.4, o.z, Math.cos(a) * 5, 0.6, Math.sin(a) * 5, 0.8, 0.5, 1.8, 0.36, 0.34, 0.31, 0, 3); } }
        const can = mine.kind !== 'owl' && !mine.down, k = can ? DAY ? 0.7 : 0.34 : 0.14, left = max(0, min(1, (o.until - state.tick) * DT / CRATE.last)); q.G.position.y = groundY(o.x, o.z) + max(0, 1.4 - (t - q.t) * 6) * ((o.until - state.tick) * DT > CRATE.last - 1 ? 1 : 0);
        fx.guides.show(RING, o.x, o.z, CRATE.r, 0.07, AMBER, { k: k * 0.5, y: 0.12 }); fx.guides.show(ARC, o.x, o.z, CRATE.r - 0.35, 0.16, AMBER, { k, half: max(0.03, left * PI), dir: PI, y: 0.12 });      // the inner line runs out with its time
        if (!DAY) fx.hold(o.x, 3, o.z, 9, 26, 1, 0.7, 0.36);
      }
      // the shelter about a carrier: one's own always, faintly; a team mate's while one's squad is near enough to use it
      if (!far) units.forEach((q, i) => { const p = state.players[i]; if (p.kind !== 'herd' || p.down || !q.shown || q.team === 'other') return; const own = i === me, r = UNITS.herd.guard.r, d = own ? 0 : hypot(q.x - u.x, q.z - u.z); if (!own && (mine.kind !== 'wick' || d > r + 14)) return; fx.guides.show(RING, q.x, q.z, r, 0.09, PALE, { k: (own ? 0.3 : d < r ? 0.5 : 0.22) * (DAY ? 1.3 : 0.6), y: 0.14 }); });
    },
    reset() { for (const id of [...live.keys()]) drop(id); }, root,
  };
}
