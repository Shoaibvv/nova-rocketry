// CREW CARD (team page)
// ------------------------------------------------------------
// one member in "The crew" list.
// the photo box has its top right corner cut off, like the triangles on our flag,
// and a little triangle sit in the cut: red for members, gold for the subteam lead.
// no photo yet? we show the first letter of their name.
// (to add a photo: see "Add a photo for anyone on the team" in README.md)
// ------------------------------------------------------------

import { asset } from "../lib/asset";

export default function CrewCard({ person, isLead }) {
  return (
    <li className={isLead ? "crew-card is-lead" : "crew-card"}>
      <div className="crew-photo">
        {person.photo ? (
          <img src={asset(person.photo)} alt={person.name} />
        ) : (
          <span className="crew-letter" aria-hidden="true">
            {person.name.charAt(0)}
          </span>
        )}
      </div>
      <p className="crew-name">{person.name}</p>
      {/* the && mean: only show this for the lead */}
      {isLead && <p className="crew-lead">Lead</p>}
    </li>
  );
}
