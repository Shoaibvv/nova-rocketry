// PAGE BACKDROP
// ------------------------------------------------------------
// the night launch photo behind the Subteams, Team, Projects and Sponsors pages.
// it is stuck to the screen (does not scroll), in the middle, and its edges
// fade into the navy so you never see where the photo end.
// the css is in app/globals.css (look for "PAGE BACKDROP")
// ------------------------------------------------------------

import { asset } from "../lib/asset";

export default function PageBackdrop() {
  return (
    <div className="page-backdrop" aria-hidden="true">
      {/* srcSet = phones get the smaller file, computers get the big sharp one */}
      <img
        src={asset("/photos/night-launch.jpg")}
        srcSet={`${asset("/photos/night-launch-900.jpg")} 900w, ${asset("/photos/night-launch.jpg")} 1424w`}
        sizes="(max-width: 700px) 900px, 1424px"
        alt=""
      />
    </div>
  );
}
