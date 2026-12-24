/* =========================================================
   STORIES PAGE SCRIPT (js/stories.js)
   Draws the story cards from family-data.js and opens the
   full story in an accessible popup when a card is clicked.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var stories = Array.isArray(data.stories) ? data.stories : [];
  var lastFocused = null;

  /* Turn text into safe HTML so story titles can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Find one story by its id. */
  function findStory(id) {
    for (var i = 0; i < stories.length; i++) {
      if (stories[i].id === id) {
        return stories[i];
      }
    }
    return null;
  }

  /* Build the HTML for one story preview card. */
  function buildStoryCard(story) {
    return (
      '<article class="story-card">' +
        '<p class="story-meta">' + escapeHtml(story.date) + " \u00b7 " + escapeHtml(story.author) + "</p>" +
        "<h2>" + escapeHtml(story.title) + "</h2>" +
        '<p class="story-excerpt">' + escapeHtml(story.excerpt) + "</p>" +
        '<button class="btn btn-outline" type="button" data-story-id="' + escapeHtml(story.id) + '" aria-label="Read the full story: ' + escapeHtml(story.title) + '">Read full story</button>' +
      "</article>"
    );
  }

  /* Draw every story card inside the grid. */
  function renderStories(grid) {
    if (!grid) {
      return;
    }
    if (!stories.length) {
      grid.innerHTML = '<div class="empty-state"><strong>No stories yet</strong>Family stories will appear here soon.</div>';
      return;
    }
    grid.innerHTML = stories.map(buildStoryCard).join("");
  }

  /* Fill the popup with the full story text, one paragraph per line. */
  function fillStoryModal(story) {
    var title = document.getElementById("storyTitle");
    if (title) {
      title.textContent = story.title || "";
    }

    var meta = document.getElementById("storyMeta");
    if (meta) {
      meta.textContent = (story.date || "") + " \u00b7 " + (story.author || "");
    }

    var body = document.getElementById("storyBody");
    if (body) {
      body.innerHTML = "";
      var paragraphs = Array.isArray(story.body)
        ? story.body
        : String(story.body || "").split(/\n\s*\n/);
      paragraphs.forEach(function (text) {
        var p = document.createElement("p");
        p.textContent = text;
        body.appendChild(p);
      });
    }
  }

  /* Open the story popup and remember which button opened it. */
  function openStory(storyId, trigger) {
    var modal = document.getElementById("storyModal");
    var story = findStory(storyId);
    if (!modal || !story) {
      return;
    }
    fillStoryModal(story);
    lastFocused = trigger || null;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  /* Close the story popup and return focus to the button that opened it. */
  function closeStory() {
    var modal = document.getElementById("storyModal");
    if (!modal || modal.hidden) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && document.body.contains(lastFocused) && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  /* Keep keyboard focus inside the open story popup when Tab is pressed. */
  function trapFocus(event) {
    var modal = document.getElementById("storyModal");
    if (!modal || modal.hidden || event.key !== "Tab") {
      return;
    }
    var focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    if (!focusable.length) {
      return;
    }
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* Start the stories page: draw cards and connect popup events. */
  function initStories() {
    var grid = document.getElementById("storiesGrid");
    if (!grid) {
      return;
    }

    renderStories(grid);

    grid.addEventListener("click", function (event) {
      var button = event.target.closest("[data-story-id]");
      if (button) {
        openStory(button.getAttribute("data-story-id"), button);
      }
    });

    var modal = document.getElementById("storyModal");
    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target.closest("[data-close-story]")) {
          closeStory();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeStory();
      }
      trapFocus(event);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStories);
  } else {
    initStories();
  }
})();
