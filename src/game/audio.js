// All sound is synthesised. Starts after the first key or click, as browsers require.
export function createAudio() {
  let ac = null, out, noise, rainG, muted = localStorage.getItem('ls.mute') === '1', lastGun = 0, lastAlarm = 0; const recent = [];
  function start() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ac = new C();
    out = ac.createGain(); out.gain.value = muted ? 0 : 0.7; const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; out.connect(comp).connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    rainG = ac.createGain(); rainG.gain.value = 0; rainG.connect(out); rainG.gain.linearRampToValueAtTime(1, ac.currentTime + 2);
    for (const [type, f, q, g] of [['highpass', 2600, 0.4, 0.035], ['bandpass', 700, 0.5, 0.05], ['lowpass', 140, 0.7, 0.12]]) { const s = src(true), fl = ac.createBiquadFilter(), v = ac.createGain(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; v.gain.value = g; s.connect(fl).connect(v).connect(rainG); s.start(0, Math.random()); }
  }
  const src = loop => { const s = ac.createBufferSource(); s.buffer = noise; s.loop = !!loop; return s; };
  function burst(t, len, f0, f1, vol, type = 'lowpass', q = 0.7) { const s = src(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len); s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 1.5, len + 0.02); }
  function tone(t, len, f0, f1, vol, type = 'sine', attack = 0.004) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0008, t + len); o.connect(g).connect(out); o.start(t); o.stop(t + len + 0.03); }
  // no more than a dozen shots and blasts start in any tenth of a second; beyond that they only make mud
  const room = () => { const t = ac.currentTime; while (recent.length && recent[0] < t - 0.1) recent.shift(); if (recent.length > 11) return false; recent.push(t); return true; };
  const near = d => Math.min(1, 1 / (1 + (d / 45) ** 2));
  const play = {
    cannon(v, t) { burst(t, 0.34, 1400, 70, 0.75 * v); tone(t, 0.3, 120, 34, 0.7 * v); }, canister(v, t) { burst(t, 0.55, 3200, 90, 0.95 * v); tone(t, 0.45, 140, 30, 0.8 * v); }, rocket(v, t) { burst(t, 0.6, 500, 2600, 0.22 * v, 'bandpass', 1.2); }, salvo(v, t) { for (let i = 0; i < 5; i++) burst(t + i * 0.07, 0.6, 450, 2400, 0.3 * v, 'bandpass', 1.2); },
    strike(v, t) { for (let i = 0; i < 4; i++) burst(t + i * 0.1, 0.35, 700, 2600, 0.3 * v, 'bandpass', 1); }, rifle(v, t) { for (let i = 0; i < 2; i++) burst(t + i * 0.085, 0.07, 3800, 700, 0.20 * v, 'bandpass', 0.8); }, mg(v, t) { for (let i = 0; i < 3; i++) burst(t + i * 0.08, 0.06, 2600, 500, 0.15 * v, 'bandpass', 0.8); }, gun(v, t) { for (let i = 0; i < 3; i++) burst(t + i * 0.09, 0.08, 1900, 260, 0.2 * v, 'bandpass', 0.8); },
    flare(v, t) { burst(t, 1.2, 1200, 3400, 0.18 * v, 'bandpass', 2); }, acid(v, t) { burst(t, 0.3, 900, 300, 0.2 * v, 'bandpass', 3); }, blast(v, t) { burst(t, 0.8, 900, 45, 0.7 * v); tone(t, 0.5, 78, 26, 0.55 * v); },
  };
  return {
    start, get muted() { return muted; },
    toggle() { muted = !muted; localStorage.setItem('ls.mute', muted ? '1' : '0'); if (out) out.gain.setTargetAtTime(muted ? 0 : 0.7, ac.currentTime, 0.05); return muted; },
    shot(w, d, mine) { if (!ac || muted || !play[w]) return; const v = near(d) * (mine ? 1 : 0.55); if (v < 0.03) return; if (!mine && (w === 'rifle' || w === 'mg' || w === 'gun')) { if (ac.currentTime - lastGun < 0.05) return; lastGun = ac.currentTime; } if (mine || room()) play[w](v, ac.currentTime); },
    alarm() { if (!ac || muted || ac.currentTime - lastAlarm < 1.5) return; const t = lastAlarm = ac.currentTime; for (let i = 0; i < 3; i++) { tone(t + i * 0.32, 0.17, 620, 610, 0.10, 'square', 0.01); tone(t + i * 0.32 + 0.16, 0.15, 465, 460, 0.10, 'square', 0.01); } },
    crash() { if (!ac || muted) return; const t = ac.currentTime; burst(t, 1.3, 1600, 60, 0.7); burst(t + 0.1, 0.9, 4200, 600, 0.25, 'bandpass', 2); tone(t, 0.9, 64, 24, 0.7); },
    lightOn() { if (!ac || muted) return; const t = ac.currentTime; [262, 392, 523, 784].forEach((f, i) => tone(t + i * 0.09, 1.1, f, f, 0.09, 'triangle', 0.02)); burst(t, 0.12, 5200, 1800, 0.12, 'bandpass', 3); },
    lightOff() { if (!ac || muted) return; const t = ac.currentTime; tone(t, 1.4, 118, 30, 0.35, 'sawtooth', 0.01); burst(t, 0.2, 3800, 300, 0.2, 'bandpass', 2); },
    click() { if (!ac || muted) return; tone(ac.currentTime, 0.09, 880, 1180, 0.07, 'triangle'); },
    ping(k) { if (!ac || muted) return; const t = ac.currentTime, f = [660, 420, 520, 740][k - 1] ?? 600; tone(t, 0.16, f, f, 0.10, 'triangle'); tone(t + 0.13, 0.22, f * (k === 2 ? 0.75 : 1.33), f * (k === 2 ? 0.75 : 1.33), 0.10, 'triangle'); },
    roar() { if (!ac || muted) return; const t = ac.currentTime; tone(t, 2.4, 72, 33, 0.55, 'sawtooth', 0.3); burst(t, 2.2, 420, 90, 0.5, 'lowpass', 4); },
    dawn() { if (!ac) return; const t = ac.currentTime; rainG.gain.setTargetAtTime(0.0, t + 3, 2.2); if (muted) return; [130.8, 196, 261.6, 329.6, 392].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * 0.5, t); o.frequency.exponentialRampToValueAtTime(f, t + 7); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 4 + i * 0.7); g.gain.exponentialRampToValueAtTime(0.0008, t + 14); o.connect(g).connect(out); o.start(t); o.stop(t + 14.2); }); },
    lost() { if (!ac || muted) return; const t = ac.currentTime; tone(t, 4, 110, 27, 0.5, 'sawtooth', 0.05); tone(t, 4, 82, 20, 0.5); },
    reset() { if (ac) rainG.gain.setTargetAtTime(1, ac.currentTime, 0.5); },
  };
}
