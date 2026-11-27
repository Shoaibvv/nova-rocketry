// BACKUP DATA
// ------------------------------------------------------------
// normally the website ask Django (our backend) for this info.
// but if Django is not running (or broken), we use this file instead
// so the website never show empty page.
//
// if you change team stuff in Django admin, maybe also change here
// so the backup is not too old. (same shape, same names)
// ------------------------------------------------------------

const backupData = {
  // the subteams.
  // the ORDER here is the order the rocket get built on the Subteams page.
  // "rocket_part" = which parts of the rocket drawing belong to the subteam.
  // rocket_part can be: aero, hardware, avionics, software, admin
  subteams: [
    {
      name: "Aerostructures",
      rocket_part: "aero",
      lead: "Joey",
      summary: "The airframe, nose cone and fins.",
      details:
        "Designs the shape of the rocket, runs flight simulations and makes sure the body holds together at full speed.",
    },
    {
      name: "Hardware",
      rocket_part: "hardware",
      lead: "",
      summary: "Motor mount, recovery and everything that gets wired or bolted.",
      details:
        "Builds the physical systems inside the rocket, including the parachute recovery that brings it home in one piece.",
    },
    {
      name: "Avionics",
      rocket_part: "avionics",
      lead: "",
      summary: "The electronics riding inside the rocket.",
      details:
        "Flight computer, sensors and tracking. Avionics members also join Hardware or Software, depending on whether they build the boards or program them.",
    },
    {
      name: "Software",
      rocket_part: "software",
      lead: "Tristan",
      summary: "Flight code, telemetry and this website.",
      details: "Writes the code on the flight computer and the ground station that listens to the rocket while it flies.",
    },
    {
      name: "Administration",
      rocket_part: "admin",
      lead: "",
      summary: "Sponsors, money, outreach and logistics.",
      details:
        "Keeps the team funded and organized, and gets everyone and everything from St. John's to Timmins.",
    },
  ],

  // EVERYONE on the team.
  // role: only for people with a title (they show big on the Team page). "" = no title
  // subteams: the subteams they are on, split with a comma
  // photo: put picture in /public/team/ then write "/team/name.jpg"
  members: [
    { name: "Andrew", role: "Team Captain", subteams: "", bio: "", photo: "" },
    { name: "Matthew", role: "Lead Engineer", subteams: "Avionics, Hardware", bio: "", photo: "" },
    { name: "Joey", role: "Aerostructures Lead", subteams: "Aerostructures", bio: "", photo: "" },
    {
      name: "Tristan",
      role: "Software & Safety Lead",
      subteams: "Avionics, Software",
      bio: "Also our Chief Safety Officer.",
      photo: "",
    },
    { name: "J.T", role: "", subteams: "Aerostructures", bio: "", photo: "" },
    { name: "Huy (Kenneth) Le", role: "", subteams: "Aerostructures", bio: "", photo: "" },
    { name: "Ben Nicholl", role: "", subteams: "Aerostructures", bio: "", photo: "" },
    { name: "Riley Stone", role: "", subteams: "Aerostructures", bio: "", photo: "" },
    { name: "Morgan Macedo", role: "", subteams: "Aerostructures", bio: "", photo: "" },
    { name: "Jacob Owens", role: "", subteams: "Aerostructures", bio: "", photo: "" },
    { name: "Adam Price", role: "", subteams: "Avionics, Hardware", bio: "", photo: "" },
    { name: "Josh Smith", role: "", subteams: "Avionics, Hardware", bio: "", photo: "" },
    { name: "Cameron Lewis", role: "", subteams: "Avionics, Hardware", bio: "", photo: "" },
    { name: "Renato", role: "", subteams: "Avionics, Software", bio: "", photo: "" },
    { name: "Patrick", role: "", subteams: "Avionics", bio: "", photo: "" },
    { name: "Shoaib", role: "", subteams: "Software", bio: "", photo: "" },
    { name: "Cliff Fortuna", role: "", subteams: "Administration", bio: "", photo: "" },
  ],

  // the plan for our first rocket. status can be: done, now, next, goal
  milestones: [
    { title: "Start the team", status: "done", details: "Nova Rocketry forms at Memorial University." },
    { title: "Recruitment night", status: "done", details: "Our first recruitment night on campus." },
    { title: "Design the rocket", status: "now", details: "Simulations, CAD and picking the motor." },
    { title: "Build and ground test", status: "next", details: "Airframe layup, avionics bench tests and recovery tests." },
    { title: "Fly at Launch Canada", status: "goal", details: "Timmins, Ontario, in August." },
  ],

  // gallery photos. empty for now! add like this:
  // { image: "/gallery/first-build.jpg", caption: "First build night" }
  gallery: [],

  // sponsors. also empty for now :( add like this:
  // { name: "Company Name", logo: "/sponsors/company.png", website: "https://..." }
  sponsors: [],
};

export default backupData;
