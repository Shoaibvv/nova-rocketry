// MEMBER TILE
// ------------------------------------------------------------
// one person on the Team page.
// if the person have a photo, we show photo.
// if no photo yet, we show the first letter of their name, big and gold.
// (to add a photo: see "Add a photo for anyone on the team" in README.md)
// ------------------------------------------------------------

import { asset } from "../lib/asset";

export default function MemberTile({ member }) {
  const firstLetter = member.name.charAt(0);

  return (
    <li className="member">
      <div className="member-picture">
        {member.photo ? (
          <img src={asset(member.photo)} alt={member.name} />
        ) : (
          <svg viewBox="0 0 400 500" aria-hidden="true">
            {/* the big letter */}
            <text className="member-letter" x="28" y="478">
              {firstLetter}
            </text>
          </svg>
        )}
      </div>

      <h2>{member.name}</h2>
      <p className="member-role">{member.role}</p>
      {/* the && mean: only show this if it is not empty */}
      {member.subteams && <p className="member-teams">{member.subteams}</p>}
      {member.bio && <p className="member-bio">{member.bio}</p>}
    </li>
  );
}
