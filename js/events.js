/* =========================================================
   EVENTS PAGE SCRIPT (js/events.js)
   Draws upcoming family events from family-data.js and keeps
   a live countdown running for each event.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var events = Array.isArray(data.events) ? data.events.slice() : [];

  /* Turn text into safe HTML so event titles can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Turn an event date string into a Date object, or null if it is invalid. */
  function parseDate(value) {
    var date = new Date(value);
    return isNaN(date.getTime()) ? null : date;
  }

  /* Add a leading zero to single-digit numbers. */
  function pad2(value) {
    return value < 10 ? "0" + value : String(value);
  }

  /* Format a date in a friendly way, like "Sunday, 21 March 2027 at 10:00". */
  function formatDate(date) {
    var dayPart = date.toLocaleDateString(undefined, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    var timePart = date.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit"
    });
    return dayPart + " at " + timePart;
  }

  /* Build one countdown box, such as "Days: 00". */
  function buildCountdownUnit(label, key) {
    return (
      '<div class="countdown-unit">' +
        '<span class="countdown-num" data-unit="' + key + '">00</span>' +
        '<span class="countdown-label">' + label + "</span>" +
      "</div>"
    );
  }

  /* Build the HTML for one event card with its live countdown. */
  function buildEventCard(event) {
    var date = parseDate(event.date);
    var dateAttr = date ? date.toISOString() : "";
    var dateText = date ? formatDate(date) : "Date to be announced";
    return (
      '<article class="event-card">' +
        '<span class="event-tag">Upcoming</span>' +
        "<h2>" + escapeHtml(event.title) + "</h2>" +
        '<p class="event-date"><time datetime="' + escapeHtml(dateAttr) + '">' + escapeHtml(dateText) + "</time></p>" +
        '<p class="event-location">' + escapeHtml(event.location || "Location to be announced") + "</p>" +
        '<p class="event-desc">' + escapeHtml(event.description || "") + "</p>" +
        '<div class="countdown" data-countdown="' + escapeHtml(event.id) + '" role="timer" aria-label="Time left until ' + escapeHtml(event.title) + '">' +
          buildCountdownUnit("Days", "days") +
          buildCountdownUnit("Hours", "hours") +
          buildCountdownUnit("Minutes", "minutes") +
          buildCountdownUnit("Seconds", "seconds") +
        "</div>" +
      "</article>"
    );
  }

  /* Change one countdown number inside its box. */
  function setUnit(wrap, key, value) {
    var el = wrap.querySelector('[data-unit="' + key + '"]');
    if (el) {
      el.textContent = value;
    }
  }

  /* Swap a finished countdown for a friendly message. */
  function markEnded(wrap, card, tag, message) {
    if (card) {
      card.classList.add("is-past");
    }
    if (tag) {
      tag.textContent = "Past Event";
      tag.classList.add("is-past");
    }
    if (!wrap.classList.contains("is-ended")) {
      wrap.classList.add("is-ended");
      wrap.removeAttribute("role");
      wrap.removeAttribute("aria-label");
      wrap.innerHTML = '<p class="countdown-ended">' + escapeHtml(message) + "</p>";
    }
  }

  /* Recalculate and draw every countdown using the current time. */
  function updateCountdowns() {
    var now = Date.now();

    events.forEach(function (event) {
      var wrap = document.querySelector('[data-countdown="' + event.id + '"]');
      if (!wrap) {
        return;
      }
      var card = wrap.closest(".event-card");
      var tag = card ? card.querySelector(".event-tag") : null;
      var target = parseDate(event.date);

      if (!target) {
        markEnded(wrap, card, tag, "Date to be announced soon.");
        return;
      }

      var difference = target.getTime() - now;
      if (difference <= 0) {
        markEnded(wrap, card, tag, "This event has passed. We hope it was a happy one.");
        return;
      }

      var totalSeconds = Math.floor(difference / 1000);
      var days = Math.floor(totalSeconds / 86400);
      var hours = Math.floor((totalSeconds % 86400) / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      setUnit(wrap, "days", pad2(days));
      setUnit(wrap, "hours", pad2(hours));
      setUnit(wrap, "minutes", pad2(minutes));
      setUnit(wrap, "seconds", pad2(seconds));
    });
  }

  /* Start the events page: sort by date, draw cards and tick every second. */
  function initEvents() {
    var grid = document.getElementById("eventsGrid");
    if (!grid) {
      return;
    }

    if (!events.length) {
      grid.innerHTML = '<div class="empty-state"><strong>No events yet</strong>New family events will appear here soon.</div>';
      return;
    }

    events.sort(function (a, b) {
      var dateA = parseDate(a.date);
      var dateB = parseDate(b.date);
      return (dateA ? dateA.getTime() : Infinity) - (dateB ? dateB.getTime() : Infinity);
    });

    grid.innerHTML = events.map(buildEventCard).join("");
    updateCountdowns();
    window.setInterval(updateCountdowns, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEvents);
  } else {
    initEvents();
  }
})();
