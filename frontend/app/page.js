// HOME PAGE  (address: "/")
// ------------------------------------------------------------
// 1. the hero: The Battery photo (components/HeroBackground.js) + the rocket launch
// 2-4. "band-solid" sections: black, so the text is easy to read.
//      they slide over the photo when you scroll.
// ------------------------------------------------------------

import Link from "next/link";
import HeroBackground from "../components/HeroBackground";
import LaunchHero from "../components/LaunchHero";
import "../styles/home.css";

// the big links. want a new one? copy one line and change it.
const explore = [
  { name: "Subteams", href: "/subteams", text: "Five subteams, one rocket. Watch it get built." },
  { name: "Team", href: "/team", text: "Our leads, and everyone on the team by subteam." },
  { name: "Projects", href: "/projects", text: "Our first rocket, the plan to fly it, and the gallery." },
  { name: "Sponsors", href: "/sponsors", text: "Our sponsor wall is empty. Your name could be the first on it." },
];

export default function HomePage() {
  return (
    <>
      <HeroBackground />

      {/* ---------- 1. HERO (The Battery at dusk) ---------- */}
      <LaunchHero />

      {/* ---------- 2. ABOUT ---------- */}
      <section className="band band-solid">
        <div className="wrap about-grid">
          <h2 className="about-title">A rocket takes more than engineers.</h2>
          <div className="about-text">
            <p>
              Our members design airframes, wire flight computers and write ground station code. Others find sponsors,
              handle the money and keep the team organized.
            </p>
            <p>
              At Launch Canada we&apos;ll fly our own rocket, watch teams from across the country launch theirs, and
              learn from people who work in aerospace.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- 3. BIG LINKS ---------- */}
      <section className="band band-solid">
        <div className="wrap">
          <h2 className="section-title">Explore the team</h2>
          <ul className="explore-list">
            {explore.map((item) => (
              <li key={item.href}>
                <Link className="explore-row" href={item.href}>
                  <span className="explore-name">{item.name}</span>
                  <span className="explore-text">{item.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- 4. SPONSOR BAND ---------- */}
      <section className="band band-solid">
        <div className="wrap sponsor-band">
          <h2>Help us get off the ground.</h2>
          <p>
            We don&apos;t have any sponsors yet. Funding, materials, machining time and mentorship all go straight into
            our first rocket and the trip to Timmins.
          </p>
          <Link className="btn btn-main" href="/sponsors">
            Become a sponsor
          </Link>
        </div>
      </section>
    </>
  );
}
