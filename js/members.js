/* =========================================================
   MEMBERS PAGE SCRIPT (js/members.js)
   Live search by name, filter by generation or relation,
   and sort by name for the member card grid.
   All member data comes from data/family-data.js.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var allMembers = Array.isArray(data.members) ? data.members : [];

  /* Turn text into safe HTML so names can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Find the pretty generation label, such as "First Generation". */
  function getGenerationLabel(generation) {
    var groups = Array.isArray(data.tree) ? data.tree : [];
    for (var i = 0; i < groups.length; i++) {
      if (Number(groups[i].generation) === Number(generation) && groups[i].label) {
        return groups[i].label;
      }
    }
    return "Generation " + generation;
  }

  /* Fill the generation dropdown with every generation in the data. */
  function fillGenerationFilter(select, members) {
    if (!select) {
      return;
    }
    var generations = [];
    var groups = Array.isArray(data.tree) ? data.tree : [];

    /* Prefer the generation groups from the tree, fall back to the members. */
    if (groups.length) {
      groups.forEach(function (group) {
        var value = String(group.generation);
        if (generations.indexOf(value) === -1) {
          generations.push(value);
        }
      });
    } else {
      members.forEach(function (member) {
        var value = String(member.generation);
        if (generations.indexOf(value) === -1) {
          generations.push(value);
        }
      });
    }

    generations.sort(function (a, b) {
      return Number(a) - Number(b);
    });

    generations.forEach(function (value) {
      var option = document.createElement("option");
      option.value = value;
      option.textContent = getGenerationLabel(value);
      select.appendChild(option);
    });
  }

  /* Fill the relation dropdown with sorted unique relations. */
  function fillRelationFilter(select, members) {
    if (!select) {
      return;
    }
    var relations = [];
    members.forEach(function (member) {
      if (member.relation && relations.indexOf(member.relation) === -1) {
        relations.push(member.relation);
      }
    });
    relations.sort(function (a, b) {
      return String(a).localeCompare(String(b));
    });
    relations.forEach(function (relation) {
      var option = document.createElement("option");
      option.value = relation;
      option.textContent = relation;
      select.appendChild(option);
    });
  }

  /* Build the HTML for one member card. */
  function buildCard(member) {
    var photo = member.photo || "assets/images/avatar.svg";
    return (
      '<article class="member-card">' +
        '<img class="member-photo" src="' + escapeHtml(photo) + '" alt="Photo of ' + escapeHtml(member.name) + '" width="104" height="104" loading="lazy">' +
        "<h3>" + escapeHtml(member.name) + "</h3>" +
        '<span class="member-relation">' + escapeHtml(member.relation) + "</span>" +
        '<p class="member-generation">' + escapeHtml(getGenerationLabel(member.generation)) + "</p>" +
        '<p class="member-bio">' + escapeHtml(member.bio) + "</p>" +
      "</article>"
    );
  }

  /* Start the members page and wire up search, filters and sorting. */
  function initMembers() {
    var grid = document.getElementById("membersGrid");
    var search = document.getElementById("memberSearch");
    if (!grid || !search) {
      return;
    }

    var generationSelect = document.getElementById("generationFilter");
    var relationSelect = document.getElementById("relationFilter");
    var sortSelect = document.getElementById("sortOrder");
    var countEl = document.getElementById("resultsCount");
    var emptyEl = document.getElementById("emptyState");

    fillGenerationFilter(generationSelect, allMembers);
    fillRelationFilter(relationSelect, allMembers);

    /* Filter, sort and draw the member cards using the current controls. */
    function renderMembers() {
      var term = search.value.trim().toLowerCase();
      var generation = generationSelect ? generationSelect.value : "all";
      var relation = relationSelect ? relationSelect.value : "all";
      var sort = sortSelect ? sortSelect.value : "name-asc";

      var list = allMembers.filter(function (member) {
        var matchesTerm = !term || String(member.name).toLowerCase().indexOf(term) !== -1;
        var matchesGeneration = generation === "all" || String(member.generation) === generation;
        var matchesRelation = relation === "all" || member.relation === relation;
        return matchesTerm && matchesGeneration && matchesRelation;
      });

      list.sort(function (a, b) {
        var result = String(a.name).localeCompare(String(b.name), undefined, {
          numeric: true,
          sensitivity: "base"
        });
        return sort === "name-desc" ? -result : result;
      });

      grid.innerHTML = list.map(buildCard).join("");

      if (countEl) {
        countEl.textContent = "Showing " + list.length + " of " + allMembers.length + " members";
      }
      if (emptyEl) {
        emptyEl.hidden = list.length !== 0;
      }
    }

    search.addEventListener("input", renderMembers);
    if (generationSelect) {
      generationSelect.addEventListener("change", renderMembers);
    }
    if (relationSelect) {
      relationSelect.addEventListener("change", renderMembers);
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", renderMembers);
    }

    renderMembers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMembers);
  } else {
    initMembers();
  }
})();
