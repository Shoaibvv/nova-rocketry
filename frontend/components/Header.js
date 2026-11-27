"use client";
// ^ "use client" mean this code run in the browser.
//   we need it because the Menu button need to react when you click it.

// HEADER = the bar on top of every page (logo + menu links)

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import siteInfo from "../data/siteInfo";
import { asset } from "../lib/asset";

export default function Header() {
  // is the phone menu open or closed? start closed (false)
  const [menuOpen, setMenuOpen] = useState(false);

  // which page we are on. like "/team"
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="wrap header-row">
        {/* logo + name. click it to go home */}
        <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
          <img src={asset("/logo.png")} alt="" width="44" height="44" />
          <span>Nova Rocketry</span>
        </Link>

        {/* this button only show on small screens (phone). see globals.css */}
        <button
          className="menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav id="main-menu" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main">
          <ul>
            {siteInfo.pages.map((page) => {
              // check if this link is the page we are on now, so we can underline it
              const isHere = pathname === page.href || (page.href !== "/" && pathname.startsWith(page.href));
              return (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    aria-current={isHere ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {page.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
