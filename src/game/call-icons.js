// The five vehicles on the call squares (C-125): pure side views, facing right, solid, one colour, no text. 48 x 48, drawn for this game, the same weight as the pictures of 4, 5 and 6 (support-aim.js, works.js).
// A touch screen shows neither name nor number, so each stands on ONE big shape: the line of the rotor, the long gun over a whole track, the raised rack of tubes, two big wheels under an open body with a crate, the wedge on four small wheels.
// Holes are cut out (evenodd), never painted dark: the same drawing has to work at full strength and at 38 %. Any two of the eight squares, in grey at their own size, stay under a correlation of 0.5 (node tools/call-check.mjs icons).
const O = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`, P = (...l) => l.map(d => `<path fill-rule="evenodd" d="${d}"/>`).join(''), W = (y, r, hub, ...xs) => xs.map(x => P(O(x, y, r) + (hub ? O(x, y, hub) : ''))).join('');

/** Naval guns, the picture of 5 (ART-146): three solid shells coming down on a thick ring. A shell stands on its nose, 21 high, and is turned the way it flies. */
const SHELL = (x, y) => `<g transform="translate(${x} ${y}) rotate(38)">${P('M-4 -9.500h8v3h-8z', 'M-4 -5h8v5.500q0 5.500-4 10q-4-4.500-4-10z')}</g>`;
export const GUNS = P('M2 35.500a19 10.500 0 1 0 38 0a19 10.500 0 1 0 -38 0zM10 35.500a11 4.400 0 1 0 22 0a11 4.400 0 1 0 -22 0z') + SHELL(12, 13) + SHELL(25.200, 12) + SHELL(38.400, 15.500);

export const VEHICLE = {
  owl: P('M1 9h46v3H1z', 'M26 11.5h4V18h-4z') + P('M18 17h15q9 0 12 9v3l-3 2H23l-4-5-13-1.500V27H3L1 16h3.500l3 5L18 22zM34 20v5h7q-2-5-7-5z') + P('M21 35.500h23v2.600H21z', 'M26.500 30.500h2.400V36h-2.400zM37 30.500h2.400V36H37z'),
  anvil: P('M8 10h15l5 4h19v3.800H28V23H4v-7z') + P('M2 25h32l4 5H2z') + P(`M5 32h30l4 4.500-5 5.500H6l-5-5.500z${[8, 16.300, 24.600, 32.500].map(x => O(x, 36.800, 2.400)).join('')}`),
  rain: P('M34 22h7l5 7v8H34zM37 25v4h6l-2.700-4z') + P('M2 36h44v2.500H2z') + P('M18 27h3.500v10H18z') + W(40, 4, 0, 8, 18, 40) + `<g transform="rotate(-30 7 33)">${P('M6 21h4v12H6z', 'M9 21h25v3.200H9zM9 25.400h27v3.200H9zM9 29.800h25V33H9z')}</g>`,
  mule: P('M3 7.500h15V19H3zM9.300 7.500v4h2.400v-4z') + P('M2 21h25v3h7v-3h9l4 3.500V29H2z') + P('M30 21.500L26.500 10h2.800L33 21.500z') + W(34, 8.500, 3.300, 11, 37),
  herd: P('M6 17h13l3 2.500h14v2.500H22v3H4z', 'M2 10.500h10v5H9.500V18h-3v-2.500H2z') + P('M1 27h22l24 9.500L42 39H3l-2-3z') + W(41.500, 3.200, 0, 7, 16.500, 26, 35.500),
};
