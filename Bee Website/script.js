/* Fire Honey Bee Farm — interactions */
(function () {
  "use strict";

  /* ---- Year in footer ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Hero load animation (line-by-line + fades) ---- */
  var hero = document.getElementById("hero");
  if (hero) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { hero.classList.add("hero-anim"); });
    });
  }

  /* ---- Nav scrolled state ---- */
  var nav = document.getElementById("nav");
  function onScrollNav() {
    if (!nav) return;
    if (window.scrollY > 24) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Sticky mobile call bar ---- */
  var callBar = document.getElementById("callBar");
  var heroSection = document.getElementById("hero");
  if (callBar) {
    document.body.classList.add("has-callbar");
    var showAfter = function () {
      // show once user scrolls past the hero
      var threshold = heroSection ? heroSection.offsetHeight * 0.6 : 400;
      if (window.scrollY > threshold) callBar.classList.add("show");
      else callBar.classList.remove("show");
    };
    showAfter();
    window.addEventListener("scroll", showAfter, { passive: true });
    window.addEventListener("resize", showAfter, { passive: true });
  }

  /* ---- Swarm-box carousel dots (mobile) ---- */
  var track = document.querySelector("#swarm-boxes .grid-3");
  var dotsWrap = document.getElementById("swarmDots");
  if (track && dotsWrap) {
    var dots = dotsWrap.querySelectorAll(".dot");
    var cards = track.querySelectorAll(".card");
    var setActive = function () {
      var center = track.scrollLeft + track.clientWidth / 2;
      var active = 0;
      var best = Infinity;
      for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        var cardCenter = c.offsetLeft + c.offsetWidth / 2;
        var dist = Math.abs(cardCenter - center);
        if (dist < best) { best = dist; active = i; }
      }
      for (var j = 0; j < dots.length; j++) {
        dots[j].classList.toggle("is-active", j === active);
      }
    };
    track.addEventListener("scroll", setActive, { passive: true });
    window.addEventListener("resize", setActive, { passive: true });
    setActive();
  }
})();
