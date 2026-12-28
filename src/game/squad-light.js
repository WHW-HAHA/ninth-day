// What the infantry's own lamps light up: the torches on the rifles and the lamp of the drone. Metres and radians, nothing else in here.
// GDD C.28: the rules let a squad shoot only at what is lit, so the picture (unit-anim.js, drone.js) and the rules must take the same numbers. Change them here.
export const TORCH = { reach: 40, half: Math.PI / 9, run: 16 };          // from the squad along its aim; to each side; at a sprint they shine on the ground ahead, only this far
export const POOL = { ahead: 13, r: 16, round: 30 };                    // the drone's light: its middle ahead of the squad, its radius; while the drone circles (ability) it lies round the squad, this wide
