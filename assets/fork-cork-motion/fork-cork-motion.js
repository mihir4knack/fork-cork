/* Fork & Cork bespoke motion controller — homepage only */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;
  if (!body) return;

  function addReveal(selector, options) {
    options = options || {};
    var nodes = document.querySelectorAll(selector);
    nodes.forEach(function (el, index) {
      if (el.classList.contains("fc-reveal")) return;
      el.classList.add("fc-reveal");
      if (options.direction) el.classList.add("fc-from-" + options.direction);
      var delay = options.stagger ? Math.min(index * options.stagger, options.maxDelay || 520) : (options.delay || 0);
      el.style.setProperty("--fc-delay", delay + "ms");
    });
  }

  // Hero: staged entrance, with no initial hidden content if scripts are disabled.
  addReveal("#header1-3 .mbr-section-title", { delay: 120 });
  addReveal("#header1-3 .mbr-section-subtitle", { delay: 360 });
  addReveal("#header1-3 .mbr-text", { delay: 520 });
  addReveal("#header1-3 .mbr-section-btn", { delay: 680 });

  // About / Chef Kumar
  addReveal("#image1-4 .image-wrapper", { direction: "left", delay: 80 });
  addReveal("#image1-4 .text-wrapper > *", { stagger: 115, maxDelay: 460 });

  // Services heading and six service items
  addReveal("#content4-9 .title > *", { delay: 80 });
  addReveal("#features15-8 .item", { stagger: 95, maxDelay: 475 });

  // Specialist solutions
  addReveal("#features12-7 .card-box > *", { stagger: 85, maxDelay: 425 });
  addReveal("#features12-7 .image-wrapper", { direction: "right", delay: 220 });

  // Project showcase, gallery, videos, testimonials, footer
  addReveal("#features017-a .mbr-section-head > *", { stagger: 130, maxDelay: 260 });
  addReveal("#video03-b .mbr-figure", { delay: 100 });
  addReveal("#gallery02-c .mbr-section-head > *", { stagger: 120, maxDelay: 240 });
  addReveal("#gallery02-c .gallery-image", { stagger: 42, maxDelay: 520 });
  addReveal("#testimonials2-d > .container > h3", { delay: 80 });
  addReveal("#testimonials2-d .item", { stagger: 120, maxDelay: 240 });
  addReveal("#video3-e .mbr-section-head > *", { stagger: 120, maxDelay: 240 });
  addReveal("#video3-e .video-block", { stagger: 130, maxDelay: 260 });
  addReveal("#video3-g .video-block", { stagger: 130, maxDelay: 260 });
  addReveal("#footer4-f .container > .row > div", { stagger: 100, maxDelay: 300 });

  body.classList.add("fc-motion-ready");

  if (reduceMotion) {
    document.querySelectorAll(".fc-reveal").forEach(function (el) { el.classList.add("fc-visible"); });
  } else if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("fc-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    document.querySelectorAll(".fc-reveal").forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll(".fc-reveal").forEach(function (el) { el.classList.add("fc-visible"); });
  }

  // Chef portrait begins its gentle float only after its entrance reveal.
  var chefImage = document.querySelector("#image1-4 .image-wrapper img");
  if (chefImage && !reduceMotion) {
    var floatObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        chefImage.classList.add("fc-float-ready");
        floatObserver.disconnect();
      }
    }, { threshold: 0.3 });
    floatObserver.observe(chefImage);
  }

  // Lightweight canvas sparkles: champagne-gold, restrained and pointer-safe.
  var hero = document.getElementById("header1-3");
  if (hero && !reduceMotion && window.matchMedia("(min-width: 768px)").matches) {
    var canvas = document.createElement("canvas");
    canvas.id = "fc-sparkle-canvas";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.firstChild);
    var ctx = canvas.getContext("2d");
    if (ctx) {
      var particles = [];
      var width = 0, height = 0, raf = 0;
      var count = Math.min(42, Math.max(22, Math.floor(window.innerWidth / 38)));
      function resize() {
        var rect = hero.getBoundingClientRect();
        var dpr = Math.min(window.devicePixelRatio || 1, 1.6);
        width = rect.width; height = rect.height;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = width + "px";
        canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      function seed() {
        particles = [];
        for (var i = 0; i < count; i++) {
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: .55 + Math.random() * 1.45,
            a: .16 + Math.random() * .48,
            phase: Math.random() * Math.PI * 2,
            speed: .12 + Math.random() * .32,
            drift: .08 + Math.random() * .24
          });
        }
      }
      function draw() {
        ctx.clearRect(0, 0, width, height);
        var t = Date.now() * .001;
        particles.forEach(function (p) {
          p.y -= p.speed * .22;
          p.x += Math.sin(t * .55 + p.phase) * p.drift * .25;
          if (p.y < -8) { p.y = height + 8; p.x = Math.random() * width; }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          var alpha = p.a * (.62 + .38 * Math.sin(t * 1.4 + p.phase));
          ctx.beginPath();
          ctx.fillStyle = "rgba(220,190,135," + alpha.toFixed(3) + ")";
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          if (p.r > 1.45) {
            ctx.strokeStyle = "rgba(232,205,158," + (alpha * .42).toFixed(3) + ")";
            ctx.lineWidth = .55;
            ctx.beginPath();
            ctx.moveTo(p.x - 3, p.y); ctx.lineTo(p.x + 3, p.y);
            ctx.moveTo(p.x, p.y - 3); ctx.lineTo(p.x, p.y + 3);
            ctx.stroke();
          }
        });
        raf = window.requestAnimationFrame(draw);
      }
      resize(); seed(); draw();
      var resizeTimer;
      window.addEventListener("resize", function () {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () { resize(); seed(); }, 160);
      }, { passive: true });
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) { window.cancelAnimationFrame(raf); }
        else if (!reduceMotion) { draw(); }
      });
    }
  }
})();
