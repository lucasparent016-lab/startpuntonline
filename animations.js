(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 0. Mobiel hamburgermenu: openen/sluiten, Escape, klik op link, resize naar desktop */
  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    function closeNav() {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Menu openen");
      siteNav.classList.remove("nav-open");
    }
    function openNav() {
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Menu sluiten");
      siteNav.classList.add("nav-open");
    }
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) { closeNav(); } else { openNav(); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        closeNav();
        navToggle.focus();
      }
    });
    siteNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeNav);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && navToggle.getAttribute("aria-expanded") === "true") {
        closeNav();
      }
    });
  }

  /* 1. Scroll-reveal: secties/kaarten bouwen zich op tijdens scrollen */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (revealEls.length) {
    if (prefersReduced) {
      revealEls.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* 2. Sticky nav: transparant -> solid zodra je voorbij de sentinel scrollt */
  var header = document.querySelector("header");
  var sentinel = document.querySelector(".scroll-sentinel");
  if (header && sentinel) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          header.classList.toggle("scrolled", !entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );
    navObserver.observe(sentinel);
  }

  /* 3. Custom cursor-effect: alleen desktop met fijne pointer, nooit bij reduced motion */
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  if (finePointer && !prefersReduced) {
    var dot = document.createElement("div");
    dot.id = "cursor-dot";
    var ring = document.createElement("div");
    ring.id = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";
    });

    function loop() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    document.querySelectorAll("a, button, .btn, .dienst-card, .voorbeeld-card").forEach(function (el) {
      el.addEventListener("mouseenter", function () { ring.classList.add("hovering"); });
      el.addEventListener("mouseleave", function () { ring.classList.remove("hovering"); });
    });
  }
  /* 4. Auto-scroll preview: laat de voorbeeldsite vanzelf "voorbijscrollen"
        door de iframe zelf te verschuiven (geen contentWindow-toegang nodig,
        dus geen cross-origin-probleem — werkt ook lokaal via file://). */
  if (!prefersReduced) {
    var REF_WIDTH = 1400; /* referentiebreedte waarop de voorbeeldsites ontworpen zijn */
    var previewFrames = document.querySelectorAll(".voorbeeld-visual iframe");

    previewFrames.forEach(function (iframe) {
      var container = iframe.closest(".voorbeeld-visual");
      var card = iframe.closest(".voorbeeld-card");
      if (!container) return;

      var previewHeight = parseInt(iframe.getAttribute("data-preview-height"), 10) || 2600;

      /* Iframe krijgt een vaste, "echte" desktop-grootte en wordt daarna
         geschaald + verschoven met CSS transform — dat mag altijd,
         ongeacht of de inhoud van een ander domein/bestand komt. */
      iframe.style.position = "absolute";
      iframe.style.top = "0";
      iframe.style.left = "0";
      iframe.style.width = REF_WIDTH + "px";
      iframe.style.height = previewHeight + "px";
      iframe.style.border = "none";
      iframe.style.pointerEvents = "none";
      iframe.style.transformOrigin = "top left";
      iframe.style.willChange = "transform";

      var running = false;
      var hovering = false;
      var scrollPos = 0;
      var baseSpeed = 0.6;   /* referentie-px per frame — rustig, automatisch */
      var hoverSpeed = 2.6;  /* referentie-px per frame — sneller/duidelijker bij hover */

      function paint() {
        var scale = container.clientWidth / REF_WIDTH;
        iframe.style.transform = "scale(" + scale + ") translateY(-" + scrollPos + "px)";
        return scale;
      }

      function step() {
        if (!running) return;
        var scale = container.clientWidth / REF_WIDTH || 1;
        var visibleRefHeight = container.clientHeight / scale;
        var maxScroll = Math.max(previewHeight - visibleRefHeight, 0);
        if (maxScroll > 0) {
          scrollPos += hovering ? hoverSpeed : baseSpeed;
          if (scrollPos >= maxScroll) scrollPos = 0; /* terugspringen naar boven, opnieuw beginnen */
        }
        paint();
        requestAnimationFrame(step);
      }

      function start() { if (!running) { running = true; requestAnimationFrame(step); } }
      function stop() { running = false; }

      paint(); /* meteen goed positioneren, ook voordat het gaat lopen */

      if (card) {
        card.addEventListener("mouseenter", function () { hovering = true; });
        card.addEventListener("mouseleave", function () { hovering = false; });
      }

      /* Alleen laten lopen als de kaart daadwerkelijk in beeld is (performance) */
      var frameObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) start(); else stop();
        });
      }, { threshold: 0.2 });
      frameObserver.observe(card || container);

      window.addEventListener("resize", paint);
    });
  }

  /* 5. Golvend stippenraster op de achtergrond van de hero */
  var dotsCanvas = document.querySelector(".hero-dots");
  if (dotsCanvas) {
    var dotsCtx = dotsCanvas.getContext("2d");
    var heroSection = dotsCanvas.closest(".hero");
    var SPACING = 26;   /* rasterafstand, gelijk aan het oude CSS-stippenpatroon */
    var RADIUS = 1;     /* stipgrootte, gelijk aan het oude CSS-stippenpatroon */
    var AMPLITUDE = 5;  /* golfhoogte in px */
    var WAVELENGTH = 220;
    var SPEED = 0.0018;
    var dotsRunning = false;
    var dpr = window.devicePixelRatio || 1;

    function sizeDotsCanvas() {
      var w = heroSection.clientWidth;
      var h = heroSection.clientHeight;
      dotsCanvas.width = w * dpr;
      dotsCanvas.height = h * dpr;
      dotsCanvas.style.width = w + "px";
      dotsCanvas.style.height = h + "px";
      dotsCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawDots(t) {
      var w = heroSection.clientWidth;
      var h = heroSection.clientHeight;
      dotsCtx.clearRect(0, 0, w, h);
      dotsCtx.fillStyle = "rgba(232,163,61,.14)";
      for (var y = 0; y <= h + SPACING; y += SPACING) {
        for (var x = 0; x <= w + SPACING; x += SPACING) {
          var offsetY = Math.sin(x / WAVELENGTH + t * SPEED + y / 140) * AMPLITUDE;
          dotsCtx.beginPath();
          dotsCtx.arc(x, y + offsetY, RADIUS, 0, Math.PI * 2);
          dotsCtx.fill();
        }
      }
    }

    function dotsLoop(t) {
      if (!dotsRunning) return;
      drawDots(t);
      requestAnimationFrame(dotsLoop);
    }

    sizeDotsCanvas();
    drawDots(0);

    if (!prefersReduced) {
      /* Alleen laten golven als de hero daadwerkelijk in beeld is (performance) */
      var dotsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !dotsRunning) {
            dotsRunning = true;
            requestAnimationFrame(dotsLoop);
          } else if (!entry.isIntersecting) {
            dotsRunning = false;
          }
        });
      }, { threshold: 0 });
      dotsObserver.observe(heroSection);
    }

    window.addEventListener("resize", function () {
      sizeDotsCanvas();
      if (!dotsRunning) drawDots(0);
    });
  }

  /* 6. Typewriter-effect op de URL in de browser-mockup: typen, wissen, herhalen */
  var urlEl = document.querySelector(".browserbar .url");
  if (urlEl && !prefersReduced) {
    var urlFullText = urlEl.textContent.trim();
    var urlTextSpan = document.createElement("span");
    var urlCursorSpan = document.createElement("span");
    urlCursorSpan.className = "url-cursor";
    urlEl.textContent = "";
    urlEl.appendChild(urlTextSpan);
    urlEl.appendChild(urlCursorSpan);

    var TYPE_SPEED = 90;
    var DELETE_SPEED = 50;
    var PAUSE_AFTER_TYPE = 1400;
    var PAUSE_AFTER_DELETE = 500;
    var urlCharIndex = 0;
    var urlTyping = true;
    var urlRunning = false;
    var urlTimer = null;

    function urlTick() {
      if (!urlRunning) return;
      var delay;
      if (urlTyping) {
        urlCharIndex++;
        urlTextSpan.textContent = urlFullText.slice(0, urlCharIndex);
        delay = urlCharIndex >= urlFullText.length ? PAUSE_AFTER_TYPE : TYPE_SPEED;
        if (urlCharIndex >= urlFullText.length) urlTyping = false;
      } else {
        urlCharIndex--;
        urlTextSpan.textContent = urlFullText.slice(0, urlCharIndex);
        delay = urlCharIndex <= 0 ? PAUSE_AFTER_DELETE : DELETE_SPEED;
        if (urlCharIndex <= 0) urlTyping = true;
      }
      urlTimer = setTimeout(urlTick, delay);
    }

    function startUrlTyping() { if (!urlRunning) { urlRunning = true; urlTick(); } }
    function stopUrlTyping() { urlRunning = false; clearTimeout(urlTimer); urlTimer = null; }

    /* Alleen laten typen als de mockup daadwerkelijk in beeld is (performance) */
    var urlObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) startUrlTyping(); else stopUrlTyping();
      });
    }, { threshold: 0.2 });
    urlObserver.observe(urlEl);
  }
})();
