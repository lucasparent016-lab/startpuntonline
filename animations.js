(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
})();
