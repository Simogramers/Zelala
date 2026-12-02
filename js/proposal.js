// js/proposal.js — cinematic proposal scene (proposal.html).
(function () {
  "use strict";

  const C = window.SITE_CONFIG;
  const scene = document.getElementById("scene");
  if (!C || !C.proposal || !scene) return;

  const P = C.proposal;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = window.innerWidth < 600;

  const el = {
    question: document.getElementById("question"),
    subtitle: document.getElementById("subtitle"),
    actions: document.getElementById("actions"),
    btnYes: document.getElementById("btn-yes"),
    btnThink: document.getElementById("btn-think"),
    panelYes: document.getElementById("panel-yes"),
    panelThink: document.getElementById("panel-think"),
    btnBack: document.getElementById("btn-back"),
    petals: document.getElementById("proposal-petals"),
    lights: document.getElementById("lights"),
    sparkles: document.getElementById("ring-sparkles"),
    canvas: document.getElementById("confetti")
  };

  function setText(node, text) { if (node) node.textContent = text; }
  setText(el.question, P.question);
  setText(el.subtitle, P.subtitle);
  setText(el.btnYes, P.yesLabel);
  setText(el.btnThink, P.thinkLabel);
  setText(el.btnBack, P.backLabel);
  setText(document.getElementById("yes-message"), P.yesMessage);
  setText(document.getElementById("yes-signature"), P.yesSignature);
  setText(document.getElementById("think-message"), P.thinkMessage);

  function createLights() {
    if (!el.lights || reduceMotion) return;
    const n = isSmall ? 14 : 26;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "light";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.setProperty("--s", 2 + Math.random() * 3 + "px");
      s.style.setProperty("--d", 4 + Math.random() * 6 + "s");
      s.style.setProperty("--delay", -Math.random() * 8 + "s");
      el.lights.appendChild(s);
    }
  }

  const TIMELINE = [
    { at: 400,  cls: "stage-petals" },
    { at: 2200, cls: "stage-light" },
    { at: 3800, cls: "stage-ring" },
    { at: 5600, cls: "stage-glow" },
    { at: 7000, cls: "stage-question" },
    { at: 8400, cls: "stage-actions" }
  ];

  function runTimeline() {
    scene.classList.add("stage-start");
    if (reduceMotion) {
      TIMELINE.forEach(function (s) { scene.classList.add(s.cls); });
      onActionsReady();
      return;
    }
    TIMELINE.forEach(function (s) {
      setTimeout(function () {
        scene.classList.add(s.cls);
        if (s.cls === "stage-petals") startPetals(isSmall ? 7 : 12);
        if (s.cls === "stage-glow") startSparkles();
        if (s.cls === "stage-actions") onActionsReady();
      }, s.at);
    });
  }

  function onActionsReady() {
    if (el.actions) el.actions.removeAttribute("inert");
    if (el.btnYes) el.btnYes.disabled = false;
    if (el.btnThink) el.btnThink.disabled = false;
  }

  function startPetals(count) {
    if (window.RoseUI && el.petals) window.RoseUI.createPetals(el.petals, count);
  }

  function glint(strong) {
    if (!el.sparkles || reduceMotion) return;
    const g = document.createElement("span");
    g.className = "glint" + (strong ? " glint--strong" : "");
    g.style.left = 50 + (Math.random() * 18 - 9) + "%";
    g.style.top = 16 + (Math.random() * 12 - 4) + "%";
    g.style.setProperty("--g", (strong ? 22 : 14) + Math.random() * 10 + "px");
    el.sparkles.appendChild(g);
    setTimeout(function () { g.remove(); }, 1400);
  }
  function startSparkles() {
    if (reduceMotion) return;
    glint(false);
    (function loop() {
      setTimeout(function () {
        glint(scene.classList.contains("is-celebrating"));
        loop();
      }, scene.classList.contains("is-celebrating") ? 450 : 2200 + Math.random() * 1800);
    })();
  }

  const GOLD = ["#D9A85C", "#F7D9A8", "#E98AA8", "#F8DCE6", "#FFF8FA", "#CDB8F0"];
  let confetti = [];
  let raf = null;
  let ctx = null;

  function sizeCanvas() {
    if (!el.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.canvas.width = window.innerWidth * dpr;
    el.canvas.height = window.innerHeight * dpr;
    el.canvas.style.width = window.innerWidth + "px";
    el.canvas.style.height = window.innerHeight + "px";
    ctx = el.canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burstConfetti() {
    if (!el.canvas || reduceMotion) return;
    sizeCanvas();
    const n = isSmall ? 90 : 160;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.42;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = 4 + Math.random() * 9;
      confetti.push({
        x: cx, y: cy,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v - 5,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: GOLD[(Math.random() * GOLD.length) | 0],
        life: 0,
        max: 140 + Math.random() * 80
      });
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function tick() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confetti = confetti.filter(function (p) { return p.life < p.max; });
    confetti.forEach(function (p) {
      p.life++;
      p.vy += 0.18;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    if (confetti.length) {
      raf = requestAnimationFrame(tick);
    } else {
      raf = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  window.addEventListener("resize", function () { if (confetti.length) sizeCanvas(); });

  function showPanel(panel) {
    scene.classList.add("is-answered");
    if (el.actions) el.actions.setAttribute("inert", "");
    panel.hidden = false;
    requestAnimationFrame(function () { panel.classList.add("is-visible"); });
  }

  function hidePanel(panel, done) {
    panel.classList.remove("is-visible");
    setTimeout(function () {
      panel.hidden = true;
      if (done) done();
    }, reduceMotion ? 0 : 450);
  }

  function sayYes() {
    scene.classList.add("is-celebrating");
    if (el.btnYes) el.btnYes.disabled = true;
    if (el.btnThink) el.btnThink.disabled = true;

    startPetals(isSmall ? 18 : 30);
    burstConfetti();
    glint(true); glint(true);
    if (!reduceMotion) {
      setTimeout(burstConfetti, 900);
      setTimeout(burstConfetti, 1900);
    }
    setTimeout(function () {
      showPanel(el.panelYes);
    }, reduceMotion ? 0 : 1200);
  }

  function think() {
    showPanel(el.panelThink);
    if (el.btnBack) setTimeout(function () { el.btnBack.focus(); }, 200);
  }

  function backToQuestion() {
    hidePanel(el.panelThink, function () {
      scene.classList.remove("is-answered");
      if (el.actions) el.actions.removeAttribute("inert");
      if (el.btnThink) el.btnThink.focus();
    });
  }

  if (el.btnYes) el.btnYes.addEventListener("click", sayYes);
  if (el.btnThink) el.btnThink.addEventListener("click", think);
  if (el.btnBack) el.btnBack.addEventListener("click", backToQuestion);

  document.addEventListener("visibilitychange", function () {
    scene.classList.toggle("is-paused", document.hidden);
  });

  if (el.actions) el.actions.setAttribute("inert", "");
  if (el.btnYes) el.btnYes.disabled = true;
  if (el.btnThink) el.btnThink.disabled = true;

  createLights();
  runTimeline();
})();
