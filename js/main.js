/* =========================================================
   MAIN SHARED SCRIPT (js/main.js)
   Handles: dark mode, mobile menu, active nav link, home page
   content, animated counters and the back-to-top button.
   Every function checks that its elements exist, so this file
   can be loaded safely on every page.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var root = document.documentElement;

  /* Read the saved theme from localStorage, or use the system setting. */
  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem("family-theme");
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch (error) {
      /* localStorage may be blocked; fall back to the system setting. */
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  /* Apply a theme to the page and optionally remember the choice. */
  function applyTheme(theme, save) {
    root.setAttribute("data-theme", theme);
    if (save) {
      try {
        localStorage.setItem("family-theme", theme);
      } catch (error) {
        /* Ignore storage errors; the theme still applies for this visit. */
      }
    }
    var button = document.getElementById("themeToggle");
    if (button) {
      var isDark = theme === "dark";
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
  }

  /* Set up the dark mode toggle button. */
  function initTheme() {
    applyTheme(getPreferredTheme(), false);
    var button = document.getElementById("themeToggle");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark", true);
    });
  }

  /* Open or close the mobile navigation panel. */
  function setNavOpen(open) {
    var nav = document.getElementById("primaryNav");
    var toggle = document.getElementById("navToggle");
    if (!nav || !toggle) {
      return;
    }
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  /* Set up the mobile hamburger menu and close it on Escape or link click. */
  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("primaryNav");
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setNavOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !event.target.closest("#primaryNav") &&
        !event.target.closest("#navToggle")
      ) {
        setNavOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1000) {
        setNavOpen(false);
      }
    });
  }

  /* Mark the link of the current page as active for screen readers and style. */
  function highlightActiveNav() {
    var fileName = window.location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".nav-list a");
    links.forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === fileName) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* Fill the home page hero text from the family data. */
  function renderHero() {
    var family = data.family;
    if (!family) {
      return;
    }

    var title = document.getElementById("heroTitle");
    if (title && family.name) {
      title.textContent = "";
      var words = family.name.trim().split(" ");
      var lastWord = words.pop();
      if (words.length) {
        title.appendChild(document.createTextNode(words.join(" ") + " "));
      }
      var goldSpan = document.createElement("span");
      goldSpan.className = "text-gold";
      goldSpan.textContent = lastWord;
      title.appendChild(goldSpan);
    }

    var welcome = document.getElementById("heroWelcome");
    if (welcome && family.welcome) {
      welcome.textContent = family.welcome;
    }

    var tagline = document.getElementById("heroTagline");
    if (tagline && family.tagline) {
      tagline.textContent = family.tagline;
    }

    var badge = document.getElementById("sinceBadge");
    if (badge && data.stats && data.stats.years) {
      badge.textContent = "Since " + (new Date().getFullYear() - Number(data.stats.years));
    }
  }

  /* Fill the featured memory section from the family data. */
  function renderFeaturedMemory() {
    var memory = data.featuredMemory;
    if (!memory) {
      return;
    }

    var image = document.getElementById("memoryImage");
    if (image && memory.image) {
      image.src = memory.image;
      image.alt = memory.title || "Featured family memory";
    }

    var year = document.getElementById("memoryYear");
    if (year && memory.year) {
      year.textContent = String(memory.year);
    }

    var title = document.getElementById("memoryTitle");
    if (title && memory.title) {
      title.textContent = memory.title;
    }

    var text = document.getElementById("memoryText");
    if (text && memory.text) {
      text.textContent = memory.text;
    }
  }

  /* Animate one counter from 0 up to its target value. */
  function animateCounter(element, target, suffix, duration) {
    var startTime = null;

    /* Update the number on every animation frame with an ease-out curve. */
    function step(timestamp) {
      if (startTime === null) {
        startTime = timestamp;
      }
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  /* Start the home page counters when the stats section scrolls into view. */
  function initCounters() {
    var counters = document.querySelectorAll("[data-stat]");
    if (!counters.length) {
      return;
    }

    var stats = data.stats || {};
    var suffixes = { members: "+", generations: "", years: "+" };
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var canObserve = "IntersectionObserver" in window;

    counters.forEach(function (counter) {
      var key = counter.getAttribute("data-stat");
      var target = stats[key];
      if (typeof target !== "number") {
        target = parseInt(counter.textContent, 10) || 0;
      }
      var suffix = suffixes[key] || "";

      if (!canObserve || reduceMotion) {
        counter.textContent = target + suffix;
        return;
      }

      counter.textContent = "0" + suffix;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(counter, target, suffix, 1400);
              observer.unobserve(counter);
            }
          });
        },
        { threshold: 0.3 }
      );

      observer.observe(counter);
    });
  }

  /* Show the back-to-top button after scrolling down and scroll up on click. */
  function initBackToTop() {
    var button = document.getElementById("backToTop");
    if (!button) {
      return;
    }

    /* Toggle the visible state based on the current scroll position. */
    function updateVisibility() {
      button.classList.toggle("is-visible", window.scrollY > 420);
    }

    window.addEventListener("scroll", updateVisibility, { passive: true });
    updateVisibility();

    button.addEventListener("click", function () {
      var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* Write the current year into every footer year placeholder. */
  function setFooterYear() {
    var years = document.querySelectorAll("[data-year]");
    years.forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* Start every shared feature after the page has loaded. */
  function init() {
    initTheme();
    initNav();
    highlightActiveNav();
    renderHero();
    renderFeaturedMemory();
    initCounters();
    initBackToTop();
    setFooterYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
