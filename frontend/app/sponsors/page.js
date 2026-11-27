// SPONSORS PAGE  (address: "/sponsors")
// we have no sponsors yet, so this page is mostly "please help us" :)

import SponsorForm from "../../components/SponsorForm";
import PageBackdrop from "../../components/PageBackdrop";
import { getData } from "../../lib/getData";
import siteInfo from "../../data/siteInfo";
import "../../styles/sponsors.css";
import { asset } from "../../lib/asset";

export const metadata = { title: "Sponsors" };

// ways people can help. add or change freely
const waysToHelp = [
  { title: "Funding", text: "Motors, airframe materials and the trip from St. John's to Timmins." },
  { title: "Materials and parts", text: "Composites, aluminum, electronics and recovery gear." },
  { title: "Machining and manufacturing", text: "Shop time, CNC work or 3D printing for parts we can't make on campus." },
  { title: "Mentorship", text: "Advice from engineers and certified high-power rocketry flyers." },
];

export default async function SponsorsPage() {
  // our Instagram, from data/siteInfo.js
  const instagram = siteInfo.socials.find((s) => s.label === "Instagram");

  // on GitHub Pages there is no Django (yet), so the form could not send anything.
  // then the GitHub workflow set NEXT_PUBLIC_NO_BACKEND=1 and we show an Instagram button instead.
  const formOn = process.env.NEXT_PUBLIC_NO_BACKEND !== "1";

  const sponsors = await getData("sponsors");

  return (
    <>
      {/* the night launch photo behind this page */}
      <PageBackdrop />

      <section className="wrap">
        <div className="page-top">
          <h1>Become our first sponsor</h1>
          <p className="page-lead">
            We&apos;re a brand-new team and we don&apos;t have any sponsors yet. Support at this stage shapes our first
            rocket and helps get it to Launch Canada.
          </p>
        </div>
      </section>

      {/* ---------- WAYS TO HELP ---------- */}
      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Ways to help</h2>
          <ul className="help-list">
            {waysToHelp.map((way) => (
              <li key={way.title}>
                <h3>{way.title}</h3>
                <p>{way.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- SPONSOR WALL ---------- */}
      <section className="band band-sky">
        <div className="wrap">
          <h2 className="section-title">Sponsor wall</h2>

          {sponsors.length === 0 ? (
            // no sponsors yet: show empty spots
            <ul className="sponsor-wall">
              <li className="wall-slot wall-open">This spot is open</li>
              <li className="wall-slot" aria-hidden="true"></li>
              <li className="wall-slot" aria-hidden="true"></li>
              <li className="wall-slot" aria-hidden="true"></li>
            </ul>
          ) : (
            // we have sponsors! show their logos
            <ul className="sponsor-wall">
              {sponsors.map((sponsor) => (
                <li key={sponsor.name} className="wall-slot wall-logo">
                  <a href={sponsor.website}>
                    <img src={asset(sponsor.logo)} alt={sponsor.name} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* ---------- CONTACT FORM ---------- */}
      <section className="band" id="contact">
        <div className="wrap contact-grid">
          <div>
            <h2 className="section-title">Get in touch</h2>
            {formOn ? (
              <>
                <p className="contact-text">
                  Tell us how you&apos;d like to help and someone from the team will reply by email.
                </p>
                <p className="contact-text">
                  Or message us on{" "}
                  <a href={instagram.url} target="_blank" rel="noopener noreferrer">
                    Instagram {instagram.handle}
                  </a>
                  .
                </p>
              </>
            ) : (
              <>
                <p className="contact-text">
                  Message us on Instagram at {instagram.handle} and tell us how you&apos;d like to help. Someone
                  from the team will get back to you.
                </p>
                <a className="btn btn-main" href={instagram.url} target="_blank" rel="noopener noreferrer">
                  Message us on Instagram
                </a>
              </>
            )}
          </div>
          {formOn && <SponsorForm />}
        </div>
      </section>
    </>
  );
}
