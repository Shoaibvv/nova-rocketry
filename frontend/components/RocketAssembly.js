"use client";
// ROCKET ASSEMBLY (subteams page)
// ------------------------------------------------------------
// left: a rocket drawn in SVG. its parts float in zero gravity.
// right: one section per subteam. scroll and each subteam's parts
// fly in and lock into place. after the last one: ignition!
// the logic that add/remove classes is in lib/assembly.js
// the moving is css (styles/subteams.css)
// ------------------------------------------------------------

import { useEffect, useRef } from "react";
import { startAssembly } from "../lib/assembly";
import { asset } from "../lib/asset";

// what part of the rocket each team own, in words
const partNames = {
  aero: "Nose cone, airframe and fins",
  hardware: "Motor, recovery bay and nozzle",
  avionics: "Avionics bay",
  software: "Telemetry, flight code and ground station",
  admin: "Livery and sponsor decals",
};

// one floating part. x, y, r = where it float before it lock in (r = rotation)
// d = how many seconds one "float" take (different = more natural)
function Part({ team, x, y, r, d, children }) {
  return (
    <g className="asm-part" data-team={team} style={{ "--x": x + "px", "--y": y + "px", "--r": r + "deg" }}>
      <g className="asm-float" style={{ animationDuration: d + "s" }}>
        {children}
      </g>
    </g>
  );
}

export default function RocketAssembly({ subteams, memberCounts }) {
  const rootRef = useRef(null);

  useEffect(() => {
    return startAssembly(rootRef.current);
  }, []);

  return (
    <div className="asm" ref={rootRef}>
      {/* ===== the rocket (sticky, stay on screen) ===== */}
      <div className="asm-stage">
        <svg viewBox="-260 -30 520 1090" role="img" aria-label="Our rocket, built part by part by each subteam">
          {/* ignition flame (only show at the end) */}
          <g className="asm-flame">
            <path className="flame-outer" d="M-28,884 C-30,940 -10,990 0,1050 C10,990 30,940 28,884 Z" />
            <path className="flame-inner" d="M-14,884 C-14,920 -5,950 0,990 C5,950 14,920 14,884 Z" />
          </g>

          {/* --- AEROSTRUCTURES --- */}
          <Part team="aero" x={150} y={-10} r={28} d={6.5}>
            <path className="hull" d="M-36,210 C-36,120 -14,40 0,0 C14,40 36,120 36,210 Z" />
            <text className="asm-label" x="-56" y="150" textAnchor="end">
              Nose cone
            </text>
          </Part>
          <Part team="aero" x={-175} y={40} r={-18} d={7.2}>
            <rect className="hull" x="-36" y="210" width="72" height="170" />
            <text className="asm-label" x="-56" y="300" textAnchor="end">
              Airframe
            </text>
          </Part>
          <Part team="aero" x={-130} y={70} r={-32} d={5.8}>
            <path className="hull" d="M-36,720 L-36,842 L-100,884 L-100,792 Z" />
            <text className="asm-label" x="-110" y="910" textAnchor="end">
              Fins
            </text>
          </Part>
          <Part team="aero" x={125} y={95} r={38} d={6.1}>
            <path className="hull" d="M36,720 L36,842 L100,884 L100,792 Z" />
          </Part>

          {/* --- HARDWARE --- */}
          <Part team="hardware" x={-180} y={20} r={22} d={6.8}>
            <rect className="hull" x="-36" y="470" width="72" height="140" />
            {/* folded parachute inside */}
            <path className="detail" d="M-20,560 Q0,500 20,560 M-20,560 L0,592 L20,560 M0,520 L0,592" />
            <text className="asm-label" x="-56" y="545" textAnchor="end">
              Recovery bay
            </text>
          </Part>
          <Part team="hardware" x={160} y={10} r={-14} d={7.6}>
            <rect className="hull" x="-36" y="610" width="72" height="232" />
            <rect className="detail" x="-22" y="628" width="44" height="196" />
            <text className="asm-label" x="-56" y="700" textAnchor="end">
              Motor
            </text>
          </Part>
          <Part team="hardware" x={60} y={120} r={50} d={5.4}>
            <path className="hull" d="M-22,842 L22,842 L30,884 L-30,884 Z" />
          </Part>

          {/* --- AVIONICS --- */}
          <Part team="avionics" x={180} y={40} r={-26} d={6.3}>
            <rect className="hull" x="-36" y="380" width="72" height="90" />
            {/* a tiny circuit board */}
            <rect className="detail" x="-18" y="402" width="36" height="46" />
            <path
              className="detail"
              d="M-28,412 H-18 M-28,425 H-18 M-28,438 H-18 M18,412 H28 M18,425 H28 M18,438 H28"
            />
            <text className="asm-label" x="-56" y="430" textAnchor="end">
              Avionics bay
            </text>
          </Part>

          {/* --- SOFTWARE: radio waves (telemetry) --- */}
          <Part team="software" x={170} y={-90} r={0} d={5}>
            <path className="wave wave-1" d="M58,398 Q76,425 58,452" />
            <path className="wave wave-2" d="M80,382 Q108,425 80,468" />
            <path className="wave wave-3" d="M102,366 Q140,425 102,484" />
            <text className="asm-label" x="150" y="430">
              Telemetry
            </text>
          </Part>

          {/* --- ADMINISTRATION: the livery (paint stripes + our logo) --- */}
          <Part team="admin" x={-150} y={-90} r={-40} d={6.9}>
            <rect className="stripe" x="-36" y="224" width="72" height="8" />
            <rect className="stripe" x="-36" y="358" width="72" height="8" />
            <circle className="logo-ring" cx="0" cy="295" r="31" />
            <image className="livery-logo" href={asset("/logo.png")} x="-29" y="266" width="58" height="58" />
          </Part>
        </svg>
      </div>

      {/* ===== the text sections (scroll) ===== */}
      <div className="asm-steps">
        <section className="asm-step asm-intro" data-step="0">
          <p className="asm-kicker">Every part in the air is waiting for its subteam.</p>
          <p>Scroll down and watch each subteam lock its parts into place.</p>
        </section>

        {subteams.map((team, index) => (
          <section key={team.name} className="asm-step" data-step={index + 1} data-part={team.rocket_part} tabIndex={0}>
            <div className="asm-panel">
              <h2>{team.name}</h2>
              <p className="asm-summary">{team.summary}</p>
              <p>{team.details}</p>
              <dl className="asm-facts">
                <div>
                  <dt>On the rocket</dt>
                  <dd>{partNames[team.rocket_part]}</dd>
                </div>
                <div>
                  <dt>Lead</dt>
                  <dd>{team.lead || "Not named yet"}</dd>
                </div>
                <div>
                  <dt>Members</dt>
                  <dd>{memberCounts[team.name] || 0}</dd>
                </div>
              </dl>
            </div>
          </section>
        ))}

        <section className="asm-step asm-finale" data-step={subteams.length + 1}>
          <h2>Ignition.</h2>
          <p>{subteams.length} subteams, one rocket. Next stop: Timmins, Ontario.</p>
        </section>
      </div>
    </div>
  );
}
