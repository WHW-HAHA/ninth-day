// Where the fixed panels of the page are, and what has been written on the picture itself. Labels that follow things in the world keep off both (ART-042, ART-043; C-121).
// hud.js measures the panels when the layout changes, never inside a frame; everybody else only asks. A box is left, top, right, bottom in pixels of the page.
// Ranks: a label gives way to every lower rank and to those of its own that were placed before it. 0 the clock over called fire, 1 arrows at the rim, 2 supply signs, 3 names, 4 kill numbers.
const lists = [[], [], [], [], []], cross = (o, l, t, r, b, g) => l < o[2] + g && r > o[0] - g && t < o[3] + g && b > o[1] - g;
let fixed = [], bare = [], list = fixed, pen = null; const known = new Map();
/** Metres from the camera from which the picture is the whole city (as fx.whole): no names and no kill numbers, only marks of a few pixels. */
export const WHOLE = 420;

export const panels = {
  /** all: every panel; map: the few that stay while M shows the whole city. */
  set(all, map) { fixed = all; bare = map; }, whole(v) { list = v ? bare : fixed; },
  /** The labels of rank k are about to be placed anew. */
  round(k) { lists[k].length = 0; }, claim(k, l, t, r, b) { lists[k].push([l, t, r, b]); },
  /** The first box in the way, or null. */
  wall(l, t, r, b, g = 0) { for (const o of list) if (cross(o, l, t, r, b, g)) return o; return null; },
  other(k, l, t, r, b, g = 2) { for (let i = 0; i <= k; i++) for (const o of lists[i]) if (cross(o, l, t, r, b, g)) return o; return null; },
  /** A place for a label w × h whose lower middle should be at x, y: pushed up over what is in the way, at most `up` pixels. Null: no room. Claimed. */
  put(k, x, y, w, h, up = 26) { for (let i = 0, Y = y; i < 4 && y - Y <= up; i++) { const l = x - w / 2, r = x + w / 2; if (panels.wall(l, Y - h, r, Y, 3)) return null; const o = panels.other(k, l, Y - h, r, Y); if (!o) { lists[k].push([l, Y - h, r, Y]); return Y; } Y = o[1] - 3; } return null; },
  /** How wide a piece of text is, without asking the page. */
  wide(text, px, font = '600', face = 'sans-serif') { const key = font + face + text; let w = known.get(key); if (w === undefined) { pen ??= document.createElement('canvas').getContext('2d'); pen.font = `${font} 100px ${face}`; if (known.size > 400) known.clear(); known.set(key, w = pen.measureText(text).width / 100); } return w * px; },
};
