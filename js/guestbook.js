/* =========================================================
   GUESTBOOK PAGE SCRIPT (js/guestbook.js)
   Saves visitor messages in this browser only (localStorage),
   shows them on the page and validates the form.
   No message is ever sent to a server.
   ========================================================= */

(function () {
  "use strict";

  var STORAGE_KEY = "family-guestbook";
  var MAX_ENTRIES = 100;
  var entries = [];

  /* Turn text into safe HTML so messages can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Read saved messages from this browser only. Bad data is ignored. */
  function loadEntries() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed
        .filter(function (item) {
          return (
            item &&
            typeof item.name === "string" &&
            typeof item.message === "string" &&
            typeof item.date === "string"
          );
        })
        .slice(0, MAX_ENTRIES);
    } catch (error) {
      return [];
    }
  }

  /* Save messages to this browser only. Returns true when saving works. */
  function saveEntries(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX_ENTRIES)));
      return true;
    } catch (error) {
      return false;
    }
  }

  /* Format a saved date into a friendly day, like "24 December 2026". */
  function formatDate(value) {
    var date = new Date(value);
    if (isNaN(date.getTime())) {
      return "";
    }
    return date.toLocaleDateString(undefined, {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  /* Build the HTML for one guestbook message. */
  function buildEntry(entry) {
    return (
      '<article class="guestbook-entry">' +
        '<div class="guestbook-entry-head">' +
          '<span class="guestbook-name">' + escapeHtml(entry.name) + "</span>" +
          '<span class="guestbook-date">' + escapeHtml(formatDate(entry.date)) + "</span>" +
        "</div>" +
        '<p class="guestbook-text">' + escapeHtml(entry.message) + "</p>" +
      "</article>"
    );
  }

  /* Start the guestbook page: load saved messages and handle the form. */
  function initGuestbook() {
    var form = document.getElementById("guestbookForm");
    if (!form) {
      return;
    }

    var nameInput = document.getElementById("guestName");
    var messageInput = document.getElementById("guestMessage");
    var statusEl = document.getElementById("guestbookStatus");
    var listEl = document.getElementById("guestbookList");
    var emptyEl = document.getElementById("guestbookEmpty");
    var countEl = document.getElementById("guestbookCount");

    /* Show a short success or error message under the form fields. */
    function showMessage(text, type) {
      if (!statusEl) {
        return;
      }
      statusEl.textContent = text;
      statusEl.className = "form-message is-" + type;
      statusEl.hidden = false;
    }

    /* Draw all saved messages, newest first, and update the count. */
    function renderEntries() {
      if (listEl) {
        listEl.innerHTML = entries.map(buildEntry).join("");
      }
      if (emptyEl) {
        emptyEl.hidden = entries.length !== 0;
      }
      if (countEl) {
        countEl.textContent = "(" + entries.length + ")";
      }
    }

    entries = loadEntries();
    renderEntries();

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var name = nameInput ? nameInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";

      if (!name) {
        showMessage("Please enter your name.", "error");
        if (nameInput) {
          nameInput.focus();
        }
        return;
      }
      if (!message) {
        showMessage("Please write a short message.", "error");
        if (messageInput) {
          messageInput.focus();
        }
        return;
      }

      var entry = {
        name: name.slice(0, 40),
        message: message.slice(0, 300),
        date: new Date().toISOString()
      };

      entries.unshift(entry);
      if (entries.length > MAX_ENTRIES) {
        entries = entries.slice(0, MAX_ENTRIES);
      }

      if (saveEntries(entries)) {
        form.reset();
        showMessage("Thank you! Your message has been added to the guestbook.", "success");
        renderEntries();
      } else {
        entries.shift();
        showMessage("Sorry, your browser could not save the message. Storage may be full or blocked.", "error");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGuestbook);
  } else {
    initGuestbook();
  }
})();
