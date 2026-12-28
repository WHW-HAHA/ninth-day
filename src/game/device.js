// What kind of machine this is. An iPad's Safari calls itself a Mac, so the number of touch points has to tell them apart.
const N = navigator, UA = N.userAgent, Q = new URLSearchParams(location.search), points = N.maxTouchPoints ?? 0;
export const IPAD = /iPad/.test(UA) || (/Mac/.test(N.platform || UA) && points > 1);
export const PHONE = /iPhone|iPod/.test(UA) || (/Android/.test(UA) && /Mobile/.test(UA));
/** Tablets and phones, also with a keyboard or trackpad attached. A laptop with a touch screen is not one: its main pointer is a mouse. */
export const MOBILE = IPAD || PHONE || /Android/.test(UA) || (points > 0 && matchMedia('(pointer:coarse)').matches);
/** Starts with the on-screen sticks. */
export const TOUCH = MOBILE || Q.get('touch') === '1';
