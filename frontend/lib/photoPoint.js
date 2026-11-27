// PHOTO POINT
// ------------------------------------------------------------
// the home photo (public/photos/hero-battery.jpg) is stretched to "cover" the screen,
// so the same spot of the photo is in a different place on every screen size.
// photoPoint(x, y) take a spot in PHOTO pixels and tell where it is on the SCREEN right now.
// components/LaunchHero.js use it so the rocket always lift off from the same shore.
// ------------------------------------------------------------

// the photo is 2796 x 1390 pixels. new photo? change this to its size
const PHOTO_SIZE = [2796, 1390];

export function photoPoint(x, y) {
  const photo = document.querySelector(".harbour-photo");
  if (!photo) return [0, 0];
  const w = photo.clientWidth;
  const h = photo.clientHeight;
  const style = getComputedStyle(photo);
  // "cover" = make the photo big enough to fill the screen in both directions
  const scale = Math.max(w / PHOTO_SIZE[0], h / PHOTO_SIZE[1]);
  // object-position (like "50% 40%") say how the extra part is cut off
  const [posX, posY] = style.objectPosition.split(" ").map((v) => parseFloat(v) / 100);
  return [(w - PHOTO_SIZE[0] * scale) * posX + x * scale, (h - PHOTO_SIZE[1] * scale) * posY + y * scale];
}
