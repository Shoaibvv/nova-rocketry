// HERO TITLE (home page)
// ------------------------------------------------------------
// the big poster title: "NOVA ROCKETRY" and under it "ROCKETS from the ROCK".
//
// 2 things happen here:
//   1. FIT: the 2 lines (our name and our motto) are made exactly the same width,
//      like on a real poster (we measure each line, then resize its font).
//   2. LIGHT: while the rocket fly, its fire light up the letters
//      (we move a warm light spot inside the letters, see .pt-lit in home.css).
//
// lib/launch.js call update(...) every frame with the rocket position.
// ------------------------------------------------------------

export function startHeroTitle(hero) {
  const title = hero.querySelector(".poster-title");
  const lines = title.querySelectorAll(".pt-fit");
  const litLines = title.querySelectorAll(".pt-lit");
  const content = hero.querySelector(".hero-content");

  // 1. make every line as wide as the title box
  function fit() {
    const target = title.clientWidth;
    lines.forEach((line) => {
      line.style.fontSize = "100px";
      const width = line.getBoundingClientRect().width;
      if (width > 0) line.style.fontSize = (100 * target) / width + "px";
    });
  }

  // 2. called by the launch every frame
  // info = { phase: "ignition" | "flight" | "gone", seconds, x, y, light }
  //        x, y = where the fire is on the screen, light = 0..1 how bright
  function update(info) {
    const light = info.light || 0;
    litLines.forEach((line) => {
      const box = line.getBoundingClientRect();
      line.style.setProperty("--lx", (info.x || 0) - box.left + "px");
      line.style.setProperty("--ly", (info.y || 0) - box.top + "px");
      line.style.setProperty("--lr", light * 520 + "px");
    });

    // shake the title while the motor light up
    content.classList.toggle("is-rumbling", info.phase === "ignition" || (info.phase === "flight" && info.seconds < 0.6));
  }

  fit();
  // fonts load a bit later, then the sizes change, so fit again
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("resize", fit);

  return {
    update,
    stop() {
      window.removeEventListener("resize", fit);
    },
  };
}
