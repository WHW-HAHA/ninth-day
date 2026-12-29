// Which heavy equipment is in service: the one place that says so. Everything on the portal follows it: the card of a city, the bulletins, the showroom 军械, the models that tools/portal-build.mjs packs.
// THE SWITCH. Turn it to true in the same change that brings 牧犬 and 驮马 (C-099) into the copy people play, then run tools/portal-build.mjs and tools/portal-check.mjs. Nothing else has to be changed. (PORTAL_CARS=1 PORTAL_OUT=.tmp/… node tools/portal-build.mjs builds a copy with it on, to look at beforehand.)
export const NEW_CARS = true;
export const SERVED = ['anvil', 'owl', 'rain', ...(NEW_CARS ? ['herd', 'mule'] : [])];
