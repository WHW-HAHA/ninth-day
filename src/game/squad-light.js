// What the units' own lamps light up: torches and drone of the infantry, headlights, the gunship's lamp, and the ground right round everybody. Metres and radians, nothing else in here.
// GDD C.28: the rules let a squad shoot only at what is lit, so the picture (unit-anim.js, drone.js) and the rules must take the same numbers. Change them here.
export const TORCH = { reach: 40, half: Math.PI / 9, run: 16 };          // from the squad along its aim; to each side; at a sprint they shine on the ground ahead, only this far
export const POOL = { ahead: 13, r: 16, round: 30 };                    // the drone's light: its middle ahead of the squad, its radius; while the drone circles (ability) it lies round the squad, this wide
export const HEAD = { reach: 45, half: 25 / 180 * Math.PI };            // headlights of tank and rocket truck, along the aim
export const LANCE = { reach: 62, half: 22 / 180 * Math.PI };           // the jeep's searchlight, along its gun (GDD C.36)
export const SEARCH = { r: 14, near: 20, far: 48 };                     // the gunship's lamp on the ground; how far ahead of it, along its aim
export const NEAR = 10;                                                 // round every unit
/** A cone fades over its last few metres; drawn this much longer it is still a light where the rules end it. The disc round a unit fades from two thirds of its radius on. (tools/sight-check.mjs measures all of them.) */
export const CONE = 1.03, DISC = 1.3;
