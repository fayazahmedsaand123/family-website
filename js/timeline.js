/* =========================================================
   TIMELINE PAGE SCRIPT (js/timeline.js)
   Builds the vertical family timeline from family-data.js
   and reveals each card smoothly as it scrolls into view.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var events = Array.isArray(data.timeline) ? data.timeline.slice() : [];

  /* Turn text into safe HTML so titles can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Build the HTML for one timeline card. */
  function buildItem(event) {
    return (
      '<li class="timeline-item reveal">' +
        '<article class="timeline-card">' +
          '<span class="timeline-year">' + escapeHtml(event.year) + "</span>" +
          "<h2>" + escapeHtml(event.title) + "</h2>" +
          "<p>" + escapeHtml(event.text) + "</p>" +
        "</article>" +
      "</li>"
    );
  }

  /* Show every card at once when animation is off or not supported. */
  function revealAll(items) {
    items.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* Add the visible class to each card when it scrolls into view. */
  function watchItems(items) {
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      revealAll(items);
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* Start the timeline page: sort by year, draw cards and watch scroll. */
  function initTimeline() {
    var list = document.getElementById("timelineList");
    if (!list) {
      return;
    }
    events.sort(function (a, b) {
      return Number(a.year) - Number(b.year);
    });
    list.innerHTML = events.map(buildItem).join("");
    watchItems(list.querySelectorAll(".timeline-item"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTimeline);
  } else {
    initTimeline();
  }
})();
