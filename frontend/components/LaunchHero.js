"use client";
// LAUNCH HERO = the first screen of the home page.
// layers from back to front:
//   1. the photo of The Battery at dusk (in components/HeroBackground.js)
//   2. a dark shade in the middle so the text is easy to read
//   3. our logo
//   4. a canvas where the rocket fly with a white trail (lib/launch.js)
//      -> it is in FRONT of the logo, so the rocket can land on the logo rocket
//   5. the big title + text + buttons, all centered (lib/heroTitle.js fit the title)

import { useEffect, useRef } from "react";
import Link from "next/link";
import { startLaunch } from "../lib/launch";
import { startHeroTitle } from "../lib/heroTitle";
import { flightToLogo } from "../lib/flightPath";
import { asset } from "../lib/asset";

export default function LaunchHero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const logoRef = useRef(null);
  const launchRef = useRef(null);

  useEffect(() => {
    const title = startHeroTitle(heroRef.current);

    // the rocket lift off from the shore and fly into the rocket on our logo (lib/flightPath.js).
    // it leave a white trail, then fade away so only the logo rocket is left, and the logo glow.
    const flight = () => flightToLogo(canvasRef.current, logoRef.current);
    launchRef.current = startLaunch(canvasRef.current, {
      path: () => flight().points,
      scale: () => [0.9, flight().size], // at the end: exactly as big as the logo rocket
      fadeFrom: 0.94, // only fade at the very end, when it is on top of the logo rocket
      trail: true,
      onUpdate(info) {
        // every frame it tell the title where its fire is (to light up the letters)
        title.update(info);
        // landed on our logo: the logo glow gold for a moment (css: .hero-logo.is-docked)
        logoRef.current.classList.toggle("is-docked", info.phase === "gone");
      },
    });

    return () => {
      launchRef.current.stop();
      title.stop();
    };
  }, []);

  return (
    <section ref={heroRef} className="launch-hero">
      <div className="hero-shade" aria-hidden="true" />
      <canvas ref={canvasRef} className="launch-canvas" aria-hidden="true" />

      <div className="wrap hero-content">
        {/* our logo, on top, in the middle */}
        <img ref={logoRef} className="hero-logo" src={asset("/logo.png")} alt="Nova Rocketry logo" width="142" height="142" />

        {/* 2 lines, both stretched to the same width (lib/heroTitle.js):
            1. our name, big
            2. our motto "ROCKETS from the ROCK" on one line */}
        <h1 className="poster-title" aria-label="Nova Rocketry: Rockets from the Rock">
          <span className="pt-line pt-fit pt-lit pt-name" aria-hidden="true">
            NOVA ROCKETRY
          </span>
          <span className="pt-line pt-fit pt-motto" aria-hidden="true">
            <span className="pt-lit pt-rockets">ROCKETS</span>
            <span className="pt-from">from the</span>
            <span className="pt-lit pt-rock">ROCK</span>
          </span>
        </h1>

        <p className="hero-lead">
          We&apos;re an engineering student rocketry team at Memorial University of Newfoundland, designing and
          building our first high-power rocket to fly at Launch Canada.
        </p>
        <div className="button-row">
          <Link className="btn btn-main" href="/subteams">
            Build the rocket with us
          </Link>
          <Link className="btn btn-line" href="/sponsors">
            Sponsor our first launch
          </Link>
        </div>
      </div>

      <div className="wrap hero-caption">
        <button className="text-button" onClick={() => launchRef.current && launchRef.current.replay()}>
          Launch again
        </button>
      </div>
    </section>
  );
}
