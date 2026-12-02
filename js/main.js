// js/main.js — shared behaviour for every page.
(function () {
  "use strict";

  const C = window.SITE_CONFIG;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "";

  /* ---------- 1. Header & footer ---------- */
  const NAV = [
    { label: "L-Bdaya", href: "index.html", key: "home" },
    { label: "Souvenirat", href: "memories.html", key: "memories" },
    { label: "L-Jenniya", href: "about.html", key: "about" },
    { label: "L-Bra", href: "letter.html", key: "letter" }
  ];

  function buildHeader() {
    if (page === "proposal") return; // keep the final scene clean
    const links = NAV.map(function (n) {
      const current = n.key === page ? ' aria-current="page"' : "";
      return '<li><a href="' + n.href + '"' + current + ">" + n.label + "</a></li>";
    }).join("");
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML =
      '<a class="brand" href="index.html"><span>✧</span>' + C.recipientName + "</a>" +
      '<nav class="site-nav" aria-label="Main"><ul>' + links + "</ul></nav>";
    document.body.prepend(header);
  }

  function buildFooter() {
    if (page === "proposal") return;
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = "<p>✧ " + C.footerText + " ✧</p>";
    document.body.appendChild(footer);
  }

  /* ---------- 2. Bind config text and images ---------- */
  function getPath(obj, path) {
    return path.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, obj);
  }
  function bindConfig() {
    document.querySelectorAll("[data-config]").forEach(function (el) {
      const v = getPath(C, el.dataset.config);
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-config-src]").forEach(function (el) {
      const v = getPath(C, el.dataset.configSrc);
      if (typeof v === "string" && v) el.setAttribute("src", v);
    });
  }

  /* ---------- 3. Scroll reveal ---------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. Page transitions ---------- */
  function initTransitions() {
    document.body.classList.add("page-ready");
    if (reduceMotion) return;
    document.addEventListener("click", function (e) {
      const a = e.target.closest("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || /^(https?:|mailto:|tel:)/.test(href)) return;
      e.preventDefault();
      document.body.classList.add("page-leaving");
      setTimeout(function () { window.location.href = href; }, 380);
    });
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) document.body.classList.remove("page-leaving");
    });
  }

  /* ---------- 5. Floating petals (shared) ---------- */
  function createPetals(container, count) {
    if (!container || reduceMotion) return;
    const glyphs = ["✧", "♡", "✿", "✦"];
    const n = window.innerWidth < 600 ? Math.ceil(count * 0.6) : count;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.textContent = glyphs[i % glyphs.length];
      p.style.left = Math.random() * 100 + "%";
      p.style.setProperty("--size", 10 + Math.random() * 14 + "px");
      p.style.setProperty("--dur", 12 + Math.random() * 12 + "s");
      p.style.setProperty("--delay", -Math.random() * 20 + "s");
      p.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
      p.style.setProperty("--spin", (Math.random() * 120 - 60) + "deg");
      container.appendChild(p);
    }
  }
  function initPetalLayers() {
    document.querySelectorAll("[data-petals]").forEach(function (el) {
      createPetals(el, parseInt(el.dataset.petals, 10) || 10);
    });
  }

  /* ---------- 6. Videos: always muted, looped, autoplay ---------- */
  function tryPlay(v) {
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p && p.catch) p.catch(function () {});
  }

  function prepareVideo(v) {
    v.muted = true;
    v.defaultMuted = true;
    v.autoplay = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute("muted", "");
    v.setAttribute("autoplay", "");
    v.setAttribute("loop", "");
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.setAttribute("preload", "auto");
    v.setAttribute("aria-hidden", "true");
    v.removeAttribute("controls");
    v.addEventListener("canplay", function () { tryPlay(v); }, { once: true });
    v.addEventListener("loadeddata", function () { tryPlay(v); }, { once: true });
    tryPlay(v);
  }

  function initVideos(scope) {
    const videos = (scope || document).querySelectorAll("video");
    if (!videos.length) return;
    videos.forEach(prepareVideo);

    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        const v = en.target;
        if (en.isIntersecting) {
          tryPlay(v);
        } else if (!reduceMotion) {
          v.pause();
        }
      });
    }, { threshold: 0.15 });
    videos.forEach(function (v) { io.observe(v); });
  }

  /* ---------- 7. Story chapters (index.html) ---------- */
  function renderChapters() {
    const mount = document.getElementById("chapters");
    if (!mount || !C.chapters) return;
    const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

    mount.innerHTML = C.chapters.map(function (ch, i) {
      const media = (ch.media || []).map(function (m) {
        if (m.type === "video") {
          return '<figure class="chapter__item chapter__item--video">' +
            '<video data-autoplay autoplay muted loop playsinline webkit-playsinline preload="auto" src="' + m.src + '"></video>' +
            (m.caption ? "<figcaption>" + m.caption + "</figcaption>" : "") + "</figure>";
        }
        return '<figure class="chapter__item">' +
          '<img src="' + m.src + '" alt="' + (m.caption || ch.title) + '" loading="lazy" decoding="async">' +
          (m.caption ? "<figcaption>" + m.caption + "</figcaption>" : "") + "</figure>";
      }).join("");

      return '<article class="chapter reveal ' + (i % 2 ? "chapter--flip" : "") + '">' +
        '<div class="chapter__text">' +
          '<span class="chapter__num">Chapitre ' + (roman[i] || ch.id) + "</span>" +
          (ch.date ? '<span class="chapter__date">' + ch.date + "</span>" : "") +
          "<h2>" + ch.title + "</h2>" +
          "<p>" + ch.text + "</p>" +
        "</div>" +
        '<div class="chapter__media">' + media + "</div>" +
      "</article>";
    }).join("");
  }

  /* ---------- 8. Nickname cards (index.html) ---------- */
  function renderNicknames() {
    const mount = document.getElementById("nicknames");
    if (!mount || !C.nicknames) return;
    mount.innerHTML = C.nicknames.map(function (n) {
      return '<div class="nickname-card reveal"><h3>' + n.name + "</h3><p>" + n.note + "</p></div>";
    }).join("");
  }

  /* ---------- Init ---------- */
  function init() {
    buildHeader();
    buildFooter();
    bindConfig();
    renderChapters();
    renderNicknames();
    if (page !== "proposal") {
      const dust = document.createElement("div");
      dust.className = "floating-dust";
      dust.setAttribute("aria-hidden", "true");
      dust.setAttribute("data-petals", "12");
      document.body.prepend(dust);
    }
    initPetalLayers();
    initReveal();
    initVideos();
    initTransitions();
  }

  window.RoseUI = { createPetals: createPetals, initVideos: initVideos, reduceMotion: reduceMotion };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
