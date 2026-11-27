// FOOTER = the bottom part of every page

import Link from "next/link";
import siteInfo from "../data/siteInfo";
import { asset } from "../lib/asset";

export default function Footer() {
  // only keep the socials that have a real link (not empty "")
  const socials = siteInfo.socials.filter((s) => s.url !== "");

  // get the year automatic, so we never need to update it
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <img src={asset("/logo.png")} alt="Nova Rocketry logo" width="72" height="72" />
          <p>
            <strong>{siteInfo.teamName}</strong>
            <br />
            Engineering student rocketry team at {siteInfo.school}, {siteInfo.city}
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <h2>Pages</h2>
          <ul>
            {siteInfo.pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* if we have no socials yet, this part just dont show */}
        {socials.length > 0 && (
          <div className="footer-links">
            <h2>Follow us</h2>
            <ul>
              {socials.map((s) => (
                <li key={s.label}>
                  {/* target="_blank" = open in a new tab, so people dont leave our site */}
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    {s.handle && <span className="footer-handle"> {s.handle}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="wrap footer-bottom">
        <p>
          © {year} {siteInfo.teamName}
        </p>
      </div>
    </footer>
  );
}
