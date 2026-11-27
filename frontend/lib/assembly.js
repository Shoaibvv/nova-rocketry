// ROCKET ASSEMBLY (subteams page)
// ------------------------------------------------------------
// the rocket parts float around in zero gravity.
// when you scroll to a subteam, ITS parts fly in and lock into the rocket.
// after the last subteam, the motor light up (ignition!).
// if you point your mouse at a subteam, its parts glow gold.
//
// the HTML/SVG is made by components/RocketAssembly.js.
// this file only add or remove css classes. the moving is done by css
// (look in styles/subteams.css for "is-docked").
//
// important attributes:
//   data-team="aero"   on each rocket part (svg)
//   data-step="1"      on each text section (1 = first subteam)
//   data-part="aero"   on each text section (which parts it own)
// ------------------------------------------------------------

export function startAssembly(root) {
  const parts = root.querySelectorAll("[data-team]");
  const sections = root.querySelectorAll("[data-step]");
  const stage = root.querySelector(".asm-stage");
  let currentStep = -1;

  // the order teams lock in = order of the sections
  const order = [];
  sections.forEach((s) => {
    if (s.dataset.part) order.push(s.dataset.part);
  });

  function setStep(step) {
    if (step === currentStep) return; // nothing changed, do nothing
    currentStep = step;
    root.dataset.step = step;
    parts.forEach((part) => {
      const index = order.indexOf(part.dataset.team);
      part.classList.toggle("is-docked", index > -1 && index < step);
      part.classList.toggle("is-active", index === step - 1);
    });
    sections.forEach((s) => s.classList.toggle("is-current", Number(s.dataset.step) === step));
    // all teams docked and we passed the last one = ignition!
    root.classList.toggle("is-ignited", step > order.length);
  }

  function setHover(team) {
    parts.forEach((part) => part.classList.toggle("is-hover", part.dataset.team === team));
  }

  // which subteam is on screen? the one whose text box is CLOSEST to the middle
  // of the reading area. we check this on every scroll, so the rocket is never late,
  // even if you scroll super fast or scroll back up.
  function findStep() {
    // on phones the rocket sit on top of the screen, so the text only use the part under it
    const phone = window.matchMedia("(max-width: 860px)").matches;
    const readingTop = phone ? stage.getBoundingClientRect().bottom : 0;
    const middle = (readingTop + window.innerHeight) / 2;

    let best = 0;
    let bestDistance = Infinity;
    sections.forEach((section) => {
      const box = (section.querySelector(".asm-panel") || section).getBoundingClientRect();
      const distance = Math.abs((box.top + box.bottom) / 2 - middle);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = Number(section.dataset.step);
      }
    });
    setStep(best);
  }

  // scroll fire many times per second. requestAnimationFrame = check max 1 time per screen frame
  let waiting = false;
  function onScroll() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      findStep();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);

  // mouse + keyboard: glow the parts of the subteam you point at
  const cleanups = [];
  sections.forEach((s) => {
    if (!s.dataset.part) return;
    const on = () => setHover(s.dataset.part);
    const off = () => setHover(null);
    s.addEventListener("mouseenter", on);
    s.addEventListener("mouseleave", off);
    s.addEventListener("focusin", on);
    s.addEventListener("focusout", off);
    cleanups.push(() => {
      s.removeEventListener("mouseenter", on);
      s.removeEventListener("mouseleave", off);
      s.removeEventListener("focusin", on);
      s.removeEventListener("focusout", off);
    });
  });

  findStep();

  return function stop() {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    cleanups.forEach((fn) => fn());
  };
}
