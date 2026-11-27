// FLIGHT PATH (home page)
// ------------------------------------------------------------
// where the launch rocket fly:
//   1. lift off from the shore of the photo, a bit left of the big title
//   2. go straight up to the height of our logo
//   3. turn and fly flat into the rocket on our logo, nose first,
//      and stop exactly on top of it (same size, same direction)
// lib/launch.js then fade our rocket away, so only the logo rocket is left.
// ------------------------------------------------------------

import { photoPoint } from "./photoPoint";

// where the rocket is inside our logo picture (public/logo.png),
// as a part of the logo size (0 = left/top edge, 1 = right/bottom edge)
const LOGO_ROCKET = { tail: 0.444, nose: 0.845, middle: 0.496 };

// our drawn rocket (in lib/launch.js) is 41 long: 17 behind its center point, 24 in front
const ROCKET_LENGTH = 41;
const ROCKET_BACK = 17;

// the shore line in the home photo (hero-battery.jpg), in photo pixels from the top
const SHORE_Y = 1210;

// canvas = the launch canvas, logo = the logo <img>
// give back the 4 points of the curve, and how big the rocket must be at the end
export function flightToLogo(canvas, logo) {
  const box = canvas.getBoundingClientRect();
  const logoBox = logo.getBoundingClientRect();

  // the logo rocket, in canvas pixels
  const tailX = logoBox.left + logoBox.width * LOGO_ROCKET.tail - box.left;
  const noseX = logoBox.left + logoBox.width * LOGO_ROCKET.nose - box.left;
  const y = logoBox.top + logoBox.height * LOGO_ROCKET.middle - box.top;
  const size = (noseX - tailX) / ROCKET_LENGTH; // our rocket size that match the logo rocket
  const end = [tailX + ROCKET_BACK * size, y];

  // start: on the shore, a bit left of the big title (on phones: under the title)
  const title = document.querySelector(".poster-title").getBoundingClientRect();
  const startX = Math.max(box.width * 0.18, title.left - box.left - 90);
  const startY = Math.min(photoPoint(0, SHORE_Y)[1] - box.top, box.height - 40);
  const start = [startX, startY];

  const up = [startX, y]; // pull point 1: straight up to the logo height
  const level = [startX + (end[0] - startX) * 0.45, y]; // pull point 2: come in flat from the left

  return { points: [start, up, level, end], size };
}
