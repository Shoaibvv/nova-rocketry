// LAYOUT
// ------------------------------------------------------------
// this file wrap EVERY page. so header and footer only need
// to be written one time here, and they show on all pages.
// ------------------------------------------------------------

// our font: Archivo. it is saved inside the project (no google needed)
// "wdth" version mean we can make it skinny (condensed) or normal width
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

import Header from "../components/Header";
import Footer from "../components/Footer";
import { asset } from "../lib/asset";

// this is the text that show in the browser tab and on google
export const metadata = {
  title: {
    default: "Nova Rocketry | Memorial University of Newfoundland",
    template: "%s | Nova Rocketry", // "%s" get replaced by page name, like "Team | Nova Rocketry"
  },
  description:
    "Nova Rocketry is an engineering student rocketry team at Memorial University of Newfoundland, building our first rocket for Launch Canada.",
  icons: { icon: asset("/logo.png") },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* this link is for keyboard users, it let them skip the menu */}
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Header />

        {/* "children" = whatever page you are on right now */}
        <main id="main">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
