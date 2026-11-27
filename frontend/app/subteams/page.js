// SUBTEAMS PAGE  (address: "/subteams")
// the subteams + members come from Django (or backup data if Django is off)

import RocketAssembly from "../../components/RocketAssembly";
import PageBackdrop from "../../components/PageBackdrop";
import { getData } from "../../lib/getData";
import "../../styles/subteams.css";

export const metadata = { title: "Subteams" };

// "async" because we must wait for Django to answer
export default async function SubteamsPage() {
  const [subteams, members] = await Promise.all([getData("subteams"), getData("members")]);

  // count how many people are in each subteam. like { Aerostructures: 7, ... }
  const memberCounts = {};
  for (const team of subteams) {
    memberCounts[team.name] = members.filter((m) => m.subteams.includes(team.name)).length;
  }

  return (
    <>
      {/* the night launch photo behind this page */}
      <PageBackdrop />

      <section className="wrap">
        <div className="page-top">
          <h1>{subteams.length} subteams, one rocket.</h1>
          <p className="page-lead">
            Every part of our rocket belongs to a subteam. Scroll to build it, and point at a subteam to see which
            parts it owns.
          </p>
        </div>
      </section>

      <RocketAssembly subteams={subteams} memberCounts={memberCounts} />

      <section className="band">
        <div className="wrap join-note">
          <h2>Want to join?</h2>
          <p>
            Recruitment is closed for this season. When it opens again we&apos;ll post it here. You won&apos;t need
            rocketry experience, and we take students from business, communications, art and design as well as
            engineering.
          </p>
        </div>
      </section>
    </>
  );
}
