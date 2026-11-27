// HERO BACKGROUND = the photo behind the first screen of the home page.
// The Battery under Signal Hill at dusk, seen across the harbour.
// it is stuck to the screen (position: fixed), so the black sections slide over it when you scroll.
// the rocket lift off from the shore of this photo (see lib/flightPath.js and lib/photoPoint.js)

import { asset } from "../lib/asset";

export default function HeroBackground() {
  return (
    <div className="hero-background" aria-hidden="true">
      {/* one big HD photo. phones zoom into the middle of it, so they need it big too */}
      <img className="harbour-photo" src={asset("/photos/hero-battery.jpg")} alt="" fetchPriority="high" />
    </div>
  );
}
