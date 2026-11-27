// SITE INFO
// small things that show in many places (header, footer).
// change them here one time and whole website update.

const siteInfo = {
  teamName: "Nova Rocketry",
  school: "Memorial University of Newfoundland",
  city: "St. John's, NL",

  // the pages in the top menu. href is the page address.
  pages: [
    { label: "Home", href: "/" },
    { label: "Subteams", href: "/subteams" },
    { label: "Team", href: "/team" },
    { label: "Projects", href: "/projects" },
    { label: "Sponsors", href: "/sponsors" },
  ],

  // social links. leave "" empty if we dont have it yet,
  // then it just dont show on the website. easy.
  socials: [
    { label: "Instagram", handle: "@novarocketrymun", url: "https://www.instagram.com/novarocketrymun/" },
    { label: "LinkedIn", url: "" },
    { label: "Email", url: "" }, // like "mailto:team@example.com"
  ],
};

export default siteInfo;
