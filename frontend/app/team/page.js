// TEAM PAGE  (address: "/team")
// top: the people with a title (big tiles)
// bottom: "the crew" = every subteam with its members (photo or first letter)

import MemberTile from "../../components/MemberTile";
import PageBackdrop from "../../components/PageBackdrop";
import CrewCard from "../../components/CrewCard";
import { getData } from "../../lib/getData";
import "../../styles/team.css";

export const metadata = { title: "Team" };

export default async function TeamPage() {
  const [members, subteams] = await Promise.all([getData("members"), getData("subteams")]);

  // people with a title (role is not empty)
  const leaders = members.filter((m) => m.role);

  return (
    <>
      {/* the night launch photo behind this page */}
      <PageBackdrop />

      <section className="wrap">
        <div className="page-top">
          <h1>Meet the team</h1>
          <p className="page-lead">
            {members.length} students across {subteams.length} subteams, building Nova Rocketry&apos;s first rocket.
          </p>
        </div>
      </section>

      {/* ---------- LEADERSHIP ---------- */}
      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Leadership</h2>
          <ul className="member-grid">
            {leaders.map((member) => (
              <MemberTile key={member.name} member={member} />
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- THE CREW (every subteam and its members) ---------- */}
      <section className="band">
        <div className="wrap">
          <h2 className="section-title">The crew</h2>
          <p className="crew-intro">
            Everyone on the team, by subteam. Some people are on two subteams, so they show up in both.
          </p>
          <ul className="crew-list">
            {subteams.map((team) => {
              // is this person the lead of this subteam?
              const isLead = (person) => team.lead !== "" && person.name.startsWith(team.lead);
              // everyone who picked this subteam, the lead first
              const people = members
                .filter((m) => m.subteams.includes(team.name))
                .sort((a, b) => isLead(b) - isLead(a));
              return (
                <li key={team.name} className="crew">
                  <div className="crew-head">
                    <h3>{team.name}</h3>
                    <p className="crew-count">
                      {people.length} {people.length === 1 ? "member" : "members"}
                    </p>
                  </div>
                  <ul className="crew-cards">
                    {people.map((person) => (
                      <CrewCard key={person.name} person={person} isLead={isLead(person)} />
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
