// js/letter.js — envelope opening + letter content (letter.html).
(function () {
  "use strict";

  const C = window.SITE_CONFIG;
  const envelope = document.getElementById("envelope");
  const openBtn = document.getElementById("open-letter");
  const paper = document.getElementById("letter-paper");
  const continueLink = document.getElementById("letter-continue");
  if (!C || !C.letter || !envelope || !openBtn || !paper) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const L = C.letter;

  /* ---------- Fill the letter from config ---------- */
  function line(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  paper.innerHTML = "";
  paper.appendChild(line("p", "letter__greeting", L.greeting));
  (L.body || []).forEach(function (text) {
    paper.appendChild(line("p", "letter__para", text));
  });
  paper.appendChild(line("p", "letter__sign", L.signature));
  paper.appendChild(line("p", "letter__name", L.signedBy));

  // Paragraphs fade in one after another once the letter is out
  paper.querySelectorAll("p").forEach(function (p, i) {
    p.style.setProperty("--i", i);
  });

  /* ---------- Open the envelope ---------- */
  let opened = false;

  function openLetter() {
    if (opened) return;
    opened = true;

    openBtn.setAttribute("aria-expanded", "true");
    openBtn.disabled = true;
    envelope.classList.add("is-open");           // flap opens, seal fades

    const slideDelay = reduceMotion ? 0 : 750;
    const doneDelay = reduceMotion ? 0 : 2200;

    setTimeout(function () {
      envelope.classList.add("is-letter-out");   // paper slides up
      paper.setAttribute("aria-hidden", "false");
    }, slideDelay);

    setTimeout(function () {
      envelope.classList.add("is-reading");      // paragraphs fade in
      openBtn.hidden = true;
      if (continueLink) {
        continueLink.hidden = false;
        continueLink.classList.add("is-visible");
      }
      paper.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }, doneDelay);
  }

  openBtn.setAttribute("aria-expanded", "false");
  paper.setAttribute("aria-hidden", "true");

  openBtn.addEventListener("click", openLetter);

  // The envelope itself is also clickable / keyboard-activatable
  envelope.setAttribute("tabindex", "0");
  envelope.setAttribute("role", "button");
  envelope.setAttribute("aria-label", "Open your letter");
  envelope.addEventListener("click", openLetter);
  envelope.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openLetter();
    }
  });
})();
