(function () {
  var wrap = document.getElementById("slides");
  if (!wrap) return;
  var slides = Array.prototype.slice.call(wrap.querySelectorAll(".slide"));
  var dotsEl = document.getElementById("dots");
  var i = 0, timer = null;
  var AUTO_MS = 0; // 0 = change only by arrows, dots or swipe; e.g. 11000 = change every 11 seconds
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  slides.forEach(function (_, n) {
    var b = document.createElement("button");
    b.className = "dot";
    b.setAttribute("aria-label", "תמונה " + (n + 1));
    b.addEventListener("click", function () { go(n); restart(); });
    dotsEl.appendChild(b);
  });
  var dots = dotsEl.querySelectorAll(".dot");

  function go(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle("active", k === i); });
    dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
  }
  function restart() {
    if (timer) clearInterval(timer);
    if (!still && AUTO_MS) timer = setInterval(function () { go(i + 1); }, AUTO_MS);
  }
  var nextBtn = document.getElementById("next"), turns = 0;
  nextBtn.addEventListener("click", function () { go(i + 1); restart(); turns++; nextBtn.style.setProperty("--turn", turns * 360 + "deg"); });
  var prevBtn = document.getElementById("prev");
  if (prevBtn) prevBtn.addEventListener("click", function () { go(i - 1); restart(); });

  // Swipe (RTL: swiping left shows the next photo)
  var x0 = null;
  wrap.parentElement.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
  wrap.parentElement.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { go(dx < 0 ? i + 1 : i - 1); restart(); }
  });

  go(0);
  restart();
})();
