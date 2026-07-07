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
      if (window.innerWidth > 900 && navToggle.getAttribute("aria-expanded") === "true") {
        closeNav();
      }
    });
  }

  /* 1. Scroll-reveal: secties en kaarten bouwen zich op tijdens scrollen */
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

  /* 3. Signature: levend identiteitspaneel - wisselt rustig tussen de drie
        klant-werelden. Pauzeert buiten beeld, en staat stil bij reduced motion
        (handmatig wisselen via de puntjes blijft dan wel werken). */
  var identity = document.getElementById("identity");
  if (identity) {
    var worlds = identity.querySelectorAll(".world");
    var dots = document.querySelectorAll(".identity-dots button");
    var current = 0;
    var idTimer = null;
    var INTERVAL = 3400;

    function showWorld(i) {
      worlds.forEach(function (w, idx) { w.classList.toggle("is-active", idx === i); });
      dots.forEach(function (d, idx) {
        if (idx === i) { d.setAttribute("aria-current", "true"); }
        else { d.removeAttribute("aria-current"); }
      });
      current = i;
    }
    function nextWorld() { showWorld((current + 1) % worlds.length); }
    function startWorlds() { if (!idTimer && !prefersReduced && worlds.length > 1) { idTimer = setInterval(nextWorld, INTERVAL); } }
    function stopWorlds() { if (idTimer) { clearInterval(idTimer); idTimer = null; } }

    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        showWorld(parseInt(d.getAttribute("data-world"), 10) || 0);
        stopWorlds();
        startWorlds();
      });
    });

    var idObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { startWorlds(); } else { stopWorlds(); }
      });
    }, { threshold: 0.25 });
    idObserver.observe(identity);
  }

  /* 4. Live preview: laat de voorbeeldsite vanzelf "voorbijscrollen" door de
        iframe zelf te verschuiven met een CSS-transform (geen contentWindow-
        toegang nodig, dus geen cross-origin-probleem, werkt ook lokaal). */
  if (!prefersReduced) {
    var REF_WIDTH = 1400; /* referentiebreedte waarop de voorbeeldsites ontworpen zijn */
    var previewFrames = document.querySelectorAll(".voorbeeld-visual iframe");

    previewFrames.forEach(function (iframe) {
      var container = iframe.closest(".voorbeeld-visual");
      var card = iframe.closest(".voorbeeld");
      if (!container) return;

      var previewHeight = parseInt(iframe.getAttribute("data-preview-height"), 10) || 2600;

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
      var baseSpeed = 0.6;
      var hoverSpeed = 2.6;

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
          if (scrollPos >= maxScroll) scrollPos = 0;
        }
        paint();
        requestAnimationFrame(step);
      }
      function start() { if (!running) { running = true; requestAnimationFrame(step); } }
      function stop() { running = false; }

      paint();

      if (card) {
        card.addEventListener("mouseenter", function () { hovering = true; });
        card.addEventListener("mouseleave", function () { hovering = false; });
      }

      var frameObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) start(); else stop();
        });
      }, { threshold: 0.2 });
      frameObserver.observe(card || container);

      window.addEventListener("resize", paint);
    });
  }

  /* 5. Preview-formulier: versturen via Netlify Forms (AJAX) met bevestiging op
        de pagina zelf. Zonder JS valt het terug op een gewone POST die Netlify
        ook verwerkt. */
  var previewForm = document.querySelector('form[name="preview"]');
  if (previewForm) {
    var formWrap = previewForm.closest(".form-wrap");
    var statusEl = previewForm.querySelector(".form-status");
    var doneEl = formWrap ? formWrap.querySelector(".form-done") : null;
    var submitBtn = previewForm.querySelector('button[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.textContent : "";

    previewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (statusEl) { statusEl.textContent = ""; statusEl.classList.remove("is-error"); }
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "Versturen..."; }

      var body = new URLSearchParams(new FormData(previewForm)).toString();
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Verzenden mislukt");
          if (doneEl) {
            previewForm.hidden = true;
            doneEl.hidden = false;
            doneEl.focus();
          } else {
            previewForm.reset();
          }
        })
        .catch(function () {
          if (statusEl) {
            statusEl.innerHTML = 'Er ging iets mis met versturen. Mail ons gerust rechtstreeks op <a href="mailto:lucasparent016@gmail.com">lucasparent016@gmail.com</a>.';
            statusEl.classList.add("is-error");
          }
        })
        .finally(function () {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = submitLabel; }
        });
    });
  }
})();
