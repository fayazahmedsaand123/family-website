/* =========================================================
   FAMILY TREE PAGE SCRIPT (js/tree.js)
   Builds the interactive tree from data/family-data.js and
   opens a popup card with a person's details when clicked.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var members = Array.isArray(data.members) ? data.members : [];
  var groups = Array.isArray(data.tree) ? data.tree : [];
  var relationships = Array.isArray(data.relationships) ? data.relationships : [];
  var lastFocused = null;

  /* Turn text into safe HTML so names can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Find one member by their id. */
  function findMember(id) {
    for (var i = 0; i < members.length; i++) {
      if (members[i].id === id) {
        return members[i];
      }
    }
    return null;
  }

  /* Find the label for a generation number, such as "Second Generation". */
  function getGenerationLabel(generation) {
    for (var i = 0; i < groups.length; i++) {
      if (Number(groups[i].generation) === Number(generation) && groups[i].label) {
        return groups[i].label;
      }
    }
    return "Generation " + generation;
  }

  /* Find the parent names for one member id, for the popup card. */
  function getParentNames(memberId) {
    var names = [];
    relationships.forEach(function (link) {
      if (link.child === memberId && Array.isArray(link.parents)) {
        link.parents.forEach(function (parentId) {
          var parent = findMember(parentId);
          if (parent) {
            names.push(parent.name);
          }
        });
      }
    });
    return names;
  }

  /* Build one clickable person node for the tree. */
  function buildNode(member) {
    var photo = member.photo || "assets/images/avatar.svg";
    return (
      '<button class="tree-node" type="button" data-member-id="' + escapeHtml(member.id) + '" aria-label="Open details for ' + escapeHtml(member.name) + ", " + escapeHtml(member.relation) + '">' +
        '<img src="' + escapeHtml(photo) + '" alt="" width="64" height="64" loading="lazy">' +
        '<span class="tree-node-text">' +
          '<span class="tree-node-name">' + escapeHtml(member.name) + "</span>" +
          '<span class="tree-node-relation">' + escapeHtml(member.relation) + "</span>" +
        "</span>" +
      "</button>"
    );
  }

  /* Build the whole tree from the generation groups. */
  function renderTree(wrap) {
    if (!wrap || !groups.length) {
      return;
    }
    var html = "";
    groups.forEach(function (group) {
      var ids = Array.isArray(group.members) ? group.members : [];
      var nodes = ids
        .map(function (id) {
          var member = findMember(id);
          return member ? buildNode(member) : "";
        })
        .join("");
      html +=
        '<div class="tree-gen">' +
          '<div class="tree-gen-label">' + escapeHtml(group.label || getGenerationLabel(group.generation)) + "</div>" +
          '<div class="tree-row">' + nodes + "</div>" +
        "</div>";
    });
    wrap.innerHTML = html;
  }

  /* Fill the popup card with one member's photo, name, bio and parents. */
  function fillModal(member) {
    var photo = document.getElementById("modalPhoto");
    if (photo) {
      photo.src = member.photo || "assets/images/avatar.svg";
      photo.alt = "Photo of " + member.name;
    }

    var relation = document.getElementById("modalRelation");
    if (relation) {
      relation.textContent = member.relation || "";
    }

    var name = document.getElementById("modalName");
    if (name) {
      name.textContent = member.name || "";
    }

    var generation = document.getElementById("modalGeneration");
    if (generation) {
      generation.textContent = getGenerationLabel(member.generation);
    }

    var bio = document.getElementById("modalBio");
    if (bio) {
      bio.textContent = member.bio || "";
    }

    var parentsEl = document.getElementById("modalParents");
    if (parentsEl) {
      var parentNames = getParentNames(member.id);
      if (parentNames.length) {
        parentsEl.textContent = "Parents: " + parentNames.join(" & ");
        parentsEl.hidden = false;
      } else {
        parentsEl.textContent = "";
        parentsEl.hidden = true;
      }
    }
  }

  /* Open the popup card for a member and remember which node opened it. */
  function openModal(memberId, trigger) {
    var modal = document.getElementById("memberModal");
    var member = findMember(memberId);
    if (!modal || !member) {
      return;
    }
    fillModal(member);
    lastFocused = trigger || null;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  /* Close the popup card and return focus to the node that opened it. */
  function closeModal() {
    var modal = document.getElementById("memberModal");
    if (!modal || modal.hidden) {
      return;
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  /* Keep keyboard focus inside the open popup when Tab is pressed. */
  function trapFocus(event) {
    var modal = document.getElementById("memberModal");
    if (!modal || modal.hidden || event.key !== "Tab") {
      return;
    }
    var dialog = modal.querySelector(".modal-dialog");
    if (!dialog) {
      return;
    }
    var focusable = dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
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

  /* Start the tree page: draw the tree and connect popup events. */
  function initTree() {
    var wrap = document.getElementById("treeWrap");
    if (!wrap) {
      return;
    }

    renderTree(wrap);

    wrap.addEventListener("click", function (event) {
      var node = event.target.closest("[data-member-id]");
      if (node) {
        openModal(node.getAttribute("data-member-id"), node);
      }
    });

    var modal = document.getElementById("memberModal");
    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target.closest("[data-close-modal]")) {
          closeModal();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeModal();
      }
      trapFocus(event);
    });

    var printBtn = document.getElementById("printTree");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTree);
  } else {
    initTree();
  }
})();
