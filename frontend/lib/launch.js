// THE LAUNCH (home page)
// ------------------------------------------------------------
// a rocket lift off with fire and smoke and fly along a curve.
// on the home page it fly into the rocket on our logo (the curve is in lib/flightPath.js).
// it leave a long white trail behind it (the trail stay after),
// the motor burn out near the end, and then our rocket fade away.
//
// we draw on a <canvas> that cover the hero area.
//
// how to use:   const launch = startLaunch(canvas, { path: () => [start, c1, c2, end], onUpdate: (info) => {} })
//               path     = the curve the rocket fly (4 points [x, y] on the canvas). optional
//               end      = (if no path) where the rocket disappear. optional
//               scale    = [start size, end size], or a function that give it back. optional
//               fadeFrom = when the rocket start to fade, 0..1 of the flight (0.75 = at 75%). optional
//               trail    = true to leave a white trail. optional
//               onUpdate = called every frame with where the fire is (optional).
//                          the home page title use it to light up its letters.
//               launch.replay()   // fly again
//               launch.stop()     // clean up
// ------------------------------------------------------------

// timing in milliseconds
const IGNITION = 900; // fire + smoke on the pad before it move
const FLIGHT = 3800; // time to fly away
const FADE_FROM = 0.75; // normally: at 75% of the flight the rocket start to fade away
const BURNOUT = [0.8, 0.92]; // the motor fire get weaker from 80% and stop at 92% of the flight

function clamp(x, min, max) {
  return Math.max(min, Math.min(max, x));
}

// point on a curvy path (a "bezier curve") at t = 0..1
function bezier(p0, p1, p2, p3, t) {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

// slow start, fast middle, slow end
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export function startLaunch(canvas, options = {}) {
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let startTime = 0;
  let frame = 0;
  let particles = []; // fire + smoke bits
  let lastBack = null; // where the rocket tail was last frame
  let goneSent = false;
  let trail = []; // every spot the rocket tail passed: the white trail in the sky

  // tell the page what is happening (x, y are turned into screen position)
  function report(info) {
    if (!options.onUpdate) return;
    const box = canvas.getBoundingClientRect();
    options.onUpdate({ ...info, x: box.left + (info.x || 0), y: box.top + (info.y || 0) });
  }

  function resize() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    // the window changed size: redraw the finished trail on its new spot
    if (goneSent && options.trail) {
      const [p0, p1, p2, p3] = path();
      trail = [];
      for (let i = 0; i <= 120; i++) trail.push(bezier(p0, p1, p2, p3, easeInOut(i / 120)));
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawTrail();
    }
  }

  // the curve the rocket fly: start, 2 "pull" points that bend the curve, end
  function path() {
    if (options.path) return options.path();
    const start = [width * (width < 700 ? 0.82 : 0.72), height + 60];
    const end = options.end ? options.end() : [width * 0.7, height * 0.08];
    const c1 = [start[0] - width * 0.02, height * 0.62];
    const c2 = [end[0] + width * 0.05, end[1] + height * 0.22];
    return [start, c1, c2, end];
  }

  function addParticle(x, y, kind, angle, size = 1) {
    const spread = kind === "fire" ? 0.5 : 1.4;
    const speed = kind === "fire" ? 90 + Math.random() * 140 : 15 + Math.random() * 40;
    const a = angle + (Math.random() - 0.5) * spread;
    particles.push({
      kind,
      x,
      y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      age: 0,
      life: kind === "fire" ? 0.25 + Math.random() * 0.3 : 2.2 + Math.random() * 2.2,
      size: (kind === "fire" ? 2 + Math.random() * 3 : 6 + Math.random() * 8) * size,
      grow: 46 * size, // how big smoke get
    });
  }

  // the long white trail: soft and faded at the start, brighter and thinner near the rocket.
  // we draw it in small pieces (chunks), each piece one smooth line with its own width + brightness.
  function drawTrail() {
    const n = trail.length;
    if (n < 2) return;
    const chunks = 24;
    ctx.save();
    ctx.lineCap = "butt"; // flat ends, so pieces dont overlap and make bright dots
    ctx.lineJoin = "round";
    for (const pass of [
      { width: 20, alpha: 0.03 }, // wide soft glow
      { width: 10, alpha: 0.06 },
      { width: 4, alpha: 0.18 },
      { width: 1.6, alpha: 0.6 }, // bright middle
    ]) {
      for (let c = 0; c < chunks; c++) {
        const a = Math.floor((c * (n - 1)) / chunks);
        const b = Math.floor(((c + 1) * (n - 1)) / chunks);
        if (b <= a) continue;
        const k = (a + b) / 2 / (n - 1); // 0 = start of the trail, 1 = near the rocket
        const fadeIn = Math.min(1, k / 0.18); // the first part of the trail fade out to nothing
        ctx.strokeStyle = `rgba(225, 232, 255, ${pass.alpha * fadeIn})`;
        ctx.lineWidth = pass.width * (1.5 - 0.9 * k);
        ctx.beginPath();
        ctx.moveTo(trail[a][0], trail[a][1]);
        for (let i = a + 1; i <= b; i++) ctx.lineTo(trail[i][0], trail[i][1]);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawRocket(x, y, angle, scale, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    // rocket point to the right in this little drawing, rotate() aim it
    ctx.fillStyle = "#ba0c2f"; // fins (flag red)
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(-6, -4);
    ctx.lineTo(-12, -11);
    ctx.lineTo(-17, -11);
    ctx.closePath();
    ctx.moveTo(-14, 4);
    ctx.lineTo(-6, 4);
    ctx.lineTo(-12, 11);
    ctx.lineTo(-17, 11);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f4f8ff"; // body + nose (white)
    ctx.beginPath();
    ctx.moveTo(-15, -4);
    ctx.lineTo(10, -4);
    ctx.quadraticCurveTo(20, -2, 24, 0);
    ctx.quadraticCurveTo(20, 2, 10, 4);
    ctx.lineTo(-15, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    // (the frame time can be a tiny bit before startTime, so never go below 0)
    const time = Math.max(0, now - startTime);
    const dt = 1 / 60;

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const [p0, p1, p2, p3] = path();
    let rocket = null;

    // ---- 1. ignition on the pad (just below the screen) ----
    if (time < IGNITION) {
      const power = time / IGNITION;
      addParticle(p0[0] + (Math.random() - 0.5) * 60, p0[1] - 30, "smoke", Math.PI + Math.random() * Math.PI, 1.8);
      // orange light glowing up from below
      const glow = ctx.createRadialGradient(p0[0], p0[1], 0, p0[0], p0[1], 1 + 260 * power);
      glow.addColorStop(0, `rgba(255, 190, 110, ${0.7 * power})`);
      glow.addColorStop(1, "rgba(255, 120, 60, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(p0[0] - 300, p0[1] - 300, 600, 600);
      report({ phase: "ignition", seconds: (IGNITION - time) / 1000, x: p0[0], y: p0[1] - 40, light: power * 0.7 });
    }

    // ---- 2. flight: fly away, get small, fade out ----
    const flightTime = time - IGNITION;
    if (flightTime >= 0 && flightTime < FLIGHT) {
      const progress = flightTime / FLIGHT;
      const t = easeInOut(progress);
      const pos = bezier(p0, p1, p2, p3, t);
      const ahead = bezier(p0, p1, p2, p3, Math.min(1, t + 0.01));
      const angle = Math.atan2(ahead[1] - pos[1], ahead[0] - pos[0]);
      // size: changes from start size to end size (options.scale = [start, end] or a function)
      const sizes = typeof options.scale === "function" ? options.scale() : options.scale;
      const [scaleFrom, scaleTo] = sizes || [2.8, 0.2];
      const scale = scaleFrom + (scaleTo - scaleFrom) * t;
      const fadeFrom = options.fadeFrom ?? FADE_FROM;
      const alpha = 1 - clamp((progress - fadeFrom) / (1 - fadeFrom), 0, 1); // fade at the end
      const motor = 1 - clamp((progress - BURNOUT[0]) / (BURNOUT[1] - BURNOUT[0]), 0, 1); // fire near the end
      rocket = { pos, angle, scale, alpha };
      report({ phase: "flight", seconds: flightTime / 1000, x: pos[0], y: pos[1], light: alpha * motor });

      const backX = pos[0] - Math.cos(angle) * 16 * scale;
      const backY = pos[1] - Math.sin(angle) * 16 * scale;
      const back = angle + Math.PI;
      // spread new fire + smoke on the line between last frame and now,
      // so the trail is smooth and not dotted. less fire when the motor burn out.
      const from = lastBack || [backX, backY];
      const fireCount = Math.round(10 * alpha * motor);
      for (let i = 0; i < fireCount; i++) {
        const k = Math.random();
        addParticle(from[0] + (backX - from[0]) * k, from[1] + (backY - from[1]) * k, "fire", back, scale);
      }
      if (alpha > 0.3 && !options.trail) {
        for (let i = 0; i < 2; i++) {
          const k = Math.random();
          addParticle(from[0] + (backX - from[0]) * k, from[1] + (backY - from[1]) * k, "smoke", back, scale);
        }
      }
      lastBack = [backX, backY];
      trail.push([backX, backY]);
      if (flightTime < 500) {
        addParticle(p0[0] + (Math.random() - 0.5) * 90, p0[1] - 30, "smoke", Math.PI + Math.random() * Math.PI, 1.8);
      }
    }

    if (options.trail) drawTrail();

    // ---- draw smoke (normal) then fire (glowy "lighter" mode) ----
    for (const kind of ["smoke", "fire"]) {
      ctx.globalCompositeOperation = kind === "fire" ? "lighter" : "source-over";
      for (const p of particles) {
        if (p.kind !== kind) continue;
        const life = p.age / p.life;
        if (kind === "fire") {
          const g = Math.round(240 - 150 * life);
          const b = Math.round(170 - 150 * life);
          ctx.fillStyle = `rgba(255, ${g}, ${b}, ${0.9 * (1 - life)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 - life * 0.5), 0, Math.PI * 2);
          ctx.fill();
        } else {
          const size = p.size + life * p.grow;
          // young smoke is lit orange by the fire, old smoke is grey
          const warm = clamp(1 - life * 4, 0, 1);
          const r = Math.round(95 + 120 * warm);
          const g = Math.round(100 + 60 * warm);
          const b = Math.round(112 - 30 * warm);
          // soft puff: strong in the middle, nothing at the edge
          const puff = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
          puff.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.09 * (1 - life)})`);
          puff.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = puff;
          ctx.beginPath();
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.globalCompositeOperation = "source-over";

    if (rocket && rocket.alpha > 0) drawRocket(rocket.pos[0], rocket.pos[1], rocket.angle, rocket.scale, rocket.alpha);

    // move every particle a little, remove the old ones
    for (const p of particles) {
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === "smoke") {
        p.vx = p.vx * 0.97 + 0.6; // slow down + wind from the ocean, blowing right
        p.vy = p.vy * 0.97 - 0.08;
      }
    }
    particles = particles.filter((p) => p.age < p.life);

    if (flightTime >= FLIGHT && !goneSent) {
      goneSent = true;
      report({ phase: "gone", light: 0 });
    }

    // rocket gone and all smoke gone? stop the loop to save battery (the trail stay)
    if (flightTime >= FLIGHT && particles.length === 0) {
      cancelAnimationFrame(frame);
      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (options.trail) drawTrail();
    }
  }

  function replay() {
    cancelAnimationFrame(frame);
    resize();
    particles = [];
    lastBack = null;
    goneSent = false;
    trail = [];
    if (reduceMotion) {
      report({ phase: "gone", light: 0 }); // people who turned motion off: no launch
      return;
    }
    startTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  const timer = setTimeout(replay, 350);

  return {
    replay,
    stop() {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    },
  };
}
