// Where the player's own weapon points on the screen. The unit fires at an enemy near the cursor, or else at one it finds itself (GDD C.16), and only the match knows which.
// So the barrel stands where the match says it does: shots leave where it points. Only while the player is sweeping the cursor, or steering the fire by hand, does it answer at once.
const TAU = Math.PI * 2, wrap = a => a - TAU * Math.floor(a / TAU + 0.5), NEAR = 0.24, LIVELY = 0.3;   // radians between cursor and barrel that still count as "pointing there"; seconds the barrel stays with a cursor that has moved

export function createBarrel() {
  let free = true, last = 0, still = 9, apart = 0, at = 0, on = false; const out = { mx: 0, mz: 0, run: false, ax: 0, az: 0 };
  return {
    reset() { free = true; on = false; still = 9; apart = 0; },
    /** An own shot: one that goes somewhere else shows that the unit has picked its own target. */
    shot(e, cmd) { if (!cmd.manual && Math.hypot(cmd.ax, cmd.az) > 0.1 && Math.abs(wrap(Math.atan2(e.tx - e.x, e.tz - e.z) - Math.atan2(cmd.ax, cmd.az))) > NEAR) free = false; },
    /** The command for the prediction: the player's own, or the same with the aim the match reports. p: the unit in the last state. */
    lead(cmd, p, dt) {
      const pointing = Math.hypot(cmd.ax, cmd.az) > 0.1, dir = pointing ? Math.atan2(cmd.ax, cmd.az) : last; still = Math.abs(wrap(dir - last)) > 0.004 ? 0 : still + dt; last = dir;
      if (Math.abs(wrap(p.aim - dir)) < NEAR) { apart = 0; free = true; } else if (still > LIVELY && (apart += dt) > LIVELY) free = false;   // the cursor rests and the barrel is still elsewhere: it has a target of its own
      if (pointing && (cmd.manual || p.gat > 0 || (still < LIVELY && free))) { on = false; return cmd; }
      if (!on) { on = true; at = p.aim; } at = wrap(at + wrap(p.aim - at) * (1 - Math.exp(-dt * 14)));    // ten states a second, drawn sixty times; the unit's own turning speed takes care of the change-over
      const r = Math.max(1, p.aimR); out.mx = cmd.mx; out.mz = cmd.mz; out.run = cmd.run; out.ax = Math.sin(at) * r; out.az = Math.cos(at) * r; return out;
    },
  };
}
