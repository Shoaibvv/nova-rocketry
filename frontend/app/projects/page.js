// PROJECTS PAGE  (address: "/projects")
// our first rocket + the plan (milestones) + the photo gallery

import { getData } from "../../lib/getData";
import PageBackdrop from "../../components/PageBackdrop";
import "../../styles/projects.css";
import { asset } from "../../lib/asset";

export const metadata = { title: "Projects" };

// words we show for each status
const statusText = {
  done: "Done",
  now: "In progress",
  next: "Next",
  goal: "Goal",
};

export default async function ProjectsPage() {
  // get 2 things from Django at the same time (faster than one by one)
  const [milestones, gallery] = await Promise.all([getData("milestones"), getData("gallery")]);

  return (
    <>
      {/* the night launch photo behind this page */}
      <PageBackdrop />

      <section className="wrap">
        <div className="page-top">
          <h1>Projects</h1>
          <p className="page-lead">What we&apos;re building, the plan to fly it, and photos along the way.</p>
        </div>
      </section>

      {/* ---------- THE ROCKET ---------- */}
      <section className="band">
        <div className="wrap project-grid">
          <div>
            <h2 className="section-title">Our first rocket</h2>
            <p className="project-text">
              A high-power rocket designed and built by Nova Rocketry students for the Launch Canada Challenge,
              Canada&apos;s largest student rocketry competition. We&apos;ll post the altitude target, motor and specs
              here once the design is locked in.
            </p>
          </div>

          {/* dl = a list of "name: value" pairs */}
          <dl className="project-facts">
            <div>
              <dt>Competition</dt>
              <dd>Launch Canada Challenge</dd>
            </div>
            <div>
              <dt>Launch site</dt>
              <dd>About 1.5 hours south-southwest of Timmins, Ontario</dd>
            </div>
            <div>
              <dt>Coordinates</dt>
              <dd>47° 59′ 27.89″ N, 81° 51′ 4.47″ W</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>August, every year</dd>
            </div>
            <div>
              <dt>Rocket name</dt>
              <dd>Not picked yet</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- THE PLAN ---------- */}
      <section className="band band-sky">
        <div className="wrap">
          <h2 className="section-title">Flight plan</h2>
          <ol className="plan">
            {milestones.map((step) => (
              <li key={step.title} className={"plan-step is-" + step.status}>
                {/* the marker: a triangle like the arrow on the flag */}
                <svg className="plan-marker" viewBox="0 0 34 38" aria-hidden="true">
                  <polygon points="2,2 32,19 2,36" />
                </svg>
                <p className="plan-status">{statusText[step.status]}</p>
                <h3>{step.title}</h3>
                <p className="plan-details">{step.details}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- GALLERY ---------- */}
      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Gallery</h2>

          {/* if no photos yet, show a message. if photos, show them */}
          {gallery.length === 0 ? (
            <div className="gallery-empty">
              <p className="gallery-empty-title">No photos yet.</p>
              <p>Pictures from build nights, tests and launch day will go here.</p>
            </div>
          ) : (
            <ul className="gallery-grid">
              {gallery.map((photo) => (
                <li key={photo.image}>
                  <figure>
                    <img src={asset(photo.image)} alt={photo.caption} loading="lazy" />
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
