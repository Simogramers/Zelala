// js/gallery.js — gallery grid + full-screen lightbox (memories.html).
(function () {
  "use strict";

  const C = window.SITE_CONFIG;
  const mount = document.getElementById("gallery-grid");
  if (!C || !C.gallery || !mount) return;

  const items = C.gallery;

  // Repeating pattern gives an asymmetrical editorial grid.
  const PATTERN = ["large", "tall", "small", "wide", "small", "tall", "small", "large", "small", "wide", "tall", "small"];

  /* ---------- Render grid ---------- */
  mount.innerHTML = items.map(function (it, i) {
    const shape = PATTERN[i % PATTERN.length];
    const caption = it.caption ? "<figcaption>" + it.caption + "</figcaption>" : "";
    const label = it.caption || ("Photo " + (i + 1));
    const media = it.type === "video"
      ? '<video data-autoplay muted loop playsinline preload="metadata" src="' + it.src + '"></video>' +
        '<span class="gallery__badge" aria-hidden="true">▶</span>'
      : '<img src="' + it.src + '" alt="' + label + '" loading="lazy" decoding="async">';

    return '<figure class="gallery__item gallery__item--' + shape + ' reveal">' +
      '<button type="button" class="gallery__open" data-index="' + i + '" aria-label="Open: ' + label + '">' +
      media + "</button>" + caption + "</figure>";
  }).join("");

  if (window.RoseUI) window.RoseUI.initVideos(mount);

  /* ---------- Lightbox markup ---------- */
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-label", "Image viewer");
  box.hidden = true;
  box.innerHTML =
    '<button type="button" class="lightbox__close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous">&#8249;</button>' +
    '<div class="lightbox__stage"></div>' +
    '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next">&#8250;</button>' +
    '<p class="lightbox__caption"></p>' +
    '<span class="lightbox__count"></span>';
  document.body.appendChild(box);

  const stage = box.querySelector(".lightbox__stage");
  const captionEl = box.querySelector(".lightbox__caption");
  const countEl = box.querySelector(".lightbox__count");
  const btnClose = box.querySelector(".lightbox__close");
  const btnPrev = box.querySelector(".lightbox__nav--prev");
  const btnNext = box.querySelector(".lightbox__nav--next");

  let current = 0;
  let lastFocus = null;

  /* ---------- Show one item ---------- */
  function show(index) {
    current = (index + items.length) % items.length;
    const it = items[current];
    stage.innerHTML = "";

    let el;
    if (it.type === "video") {
      el = document.createElement("video");
      el.src = it.src;
      el.muted = true;
      el.loop = true;
      el.autoplay = true;
      el.playsInline = true;
      el.setAttribute("playsinline", "");
      const p = el.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      el = document.createElement("img");
      el.src = it.src;
      el.alt = it.caption || "Photo " + (current + 1);
    }
    el.className = "lightbox__media";
    stage.appendChild(el);

    captionEl.textContent = it.caption || "";
    countEl.textContent = (current + 1) + " / " + items.length;

    // Preload neighbours (images only)
    [current - 1, current + 1].forEach(function (n) {
      const nb = items[(n + items.length) % items.length];
      if (nb.type !== "video") { const pre = new Image(); pre.src = nb.src; }
    });
  }

  function open(index) {
    lastFocus = document.activeElement;
    show(index);
    box.hidden = false;
    // next frame so the CSS transition runs
    requestAnimationFrame(function () { box.classList.add("is-open"); });
    document.body.classList.add("lightbox-open");
    btnClose.focus();
  }

  function close() {
    box.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    setTimeout(function () {
      box.hidden = true;
      stage.innerHTML = ""; // stops any playing video
    }, 300);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  const next = function () { show(current + 1); };
  const prev = function () { show(current - 1); };

  /* ---------- Events ---------- */
  mount.addEventListener("click", function (e) {
    const b = e.target.closest(".gallery__open");
    if (b) open(parseInt(b.dataset.index, 10));
  });

  btnClose.addEventListener("click", close);
  btnNext.addEventListener("click", next);
  btnPrev.addEventListener("click", prev);

  // Click on the dark backdrop closes
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target === stage) close();
  });

  document.addEventListener("keydown", function (e) {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
    else if (e.key === "Tab") {
      // keep focus inside the viewer
      const f = [btnClose, btnPrev, btnNext];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });

  /* ---------- Touch swipe ---------- */
  let startX = 0, startY = 0, tracking = false;
  stage.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  stage.addEventListener("touchend", function (e) {
    if (!tracking) return;
    tracking = false;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      dx < 0 ? next() : prev();
    } else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) {
      close(); // swipe down to close
    }
  }, { passive: true });
})();
