/* =========================================================
   GALLERY PAGE SCRIPT (js/gallery.js)
   Category filters, photo grid, an accessible lightbox and a
   browser-only photo upload feature saved in localStorage.
   Shared photo data comes from data/family-data.js.
   Visitor uploads are stored under the key family-gallery-uploads
   on this device only and are never sent to any server.
   ========================================================= */

(function () {
  "use strict";

  var data = window.FAMILY_DATA || {};
  var sharedPhotos = Array.isArray(data.gallery) ? data.gallery : [];
  var STORAGE_KEY = "family-gallery-uploads";
  var MAX_UPLOADS = 12;
  var MAX_FILE_BYTES = 8 * 1024 * 1024;
  var MAX_DIMENSION = 1000;
  var JPEG_QUALITY = 0.78;
  var ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

  var uploads = [];
  var allPhotos = [];
  var visiblePhotos = [];
  var currentIndex = 0;
  var lastFocused = null;

  /* Turn text into safe HTML so captions can never break the page. */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Translate a key using the shared language helper in main.js. */
  function t(key, vars) {
    if (window.FAMILY_I18N && typeof window.FAMILY_I18N.t === "function") {
      return window.FAMILY_I18N.t(key, vars);
    }
    return key;
  }

  /* Return the photo name in the active language when a translation exists. */
  function photoTitle(photo) {
    if (window.FAMILY_I18N && window.FAMILY_I18N.getLang() === "sd" && photo.titleSd) {
      return photo.titleSd;
    }
    return photo.title || "";
  }

  /* Return the photo description in the active language when available. */
  function photoCaption(photo) {
    if (window.FAMILY_I18N && window.FAMILY_I18N.getLang() === "sd" && photo.captionSd) {
      return photo.captionSd;
    }
    return photo.caption || "";
  }

  /* Check whether localStorage can be used in this browser. */
  function storageAvailable() {
    try {
      var testKey = "__family_test__";
      window.localStorage.setItem(testKey, "1");
      window.localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  /* Read saved visitor uploads from localStorage safely. */
  function loadUploads() {
    if (!storageAvailable()) {
      uploads = [];
      return;
    }
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) {
        parsed = [];
      }
      uploads = parsed.filter(function (item) {
        return item && typeof item.image === "string" && item.image.indexOf("data:image/") === 0;
      }).map(function (item) {
        return {
          id: String(item.id || "local-" + Math.random().toString(36).slice(2)),
          title: String(item.title || "Untitled photo"),
          caption: String(item.caption || ""),
          image: item.image,
          createdAt: Number(item.createdAt) || Date.now(),
          local: true
        };
      }).slice(0, MAX_UPLOADS);
    } catch (error) {
      uploads = [];
    }
  }

  /* Save visitor uploads to localStorage and report success or failure. */
  function saveUploads() {
    if (!storageAvailable()) {
      return false;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(uploads));
      return true;
    } catch (error) {
      return false;
    }
  }

  /* Rebuild the combined list with visitor uploads shown first. */
  function buildPhotoList() {
    allPhotos = uploads.concat(sharedPhotos);
  }

  /* Build the HTML for one photo tile in the grid. */
  function buildPhotoCard(photo, index) {
    var badge = photo.local ? '<span class="gallery-badge">' + escapeHtml(t("jsBadgeYourUpload")) + "</span>" : "";
    var title = photoTitle(photo);
    return (
      '<article class="gallery-item">' +
        '<button class="gallery-thumb" type="button" data-photo-index="' + index + '" aria-label="' + escapeHtml(t("jsOpenPhoto", { title: title })) + '">' +
          badge +
          '<img src="' + escapeHtml(photo.image) + '" alt="' + escapeHtml(title) + '" width="600" height="450" loading="lazy">' +
          '<span class="gallery-zoom" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M11 8v6M8 11h6"/></svg></span>' +
        "</button>" +
        '<div class="gallery-caption">' +
          "<h3>" + escapeHtml(title) + "</h3>" +
          "<p>" + escapeHtml(photoCaption(photo)) + "</p>" +
        "</div>" +
      "</article>"
    );
  }

  /* Build the photo list and draw every photo in the grid. */
  function renderGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) {
      return;
    }
    buildPhotoList();
    visiblePhotos = allPhotos.slice();
    grid.innerHTML = visiblePhotos.map(buildPhotoCard).join("");

    var countEl = document.getElementById("galleryCount");
    if (countEl) {
      countEl.textContent = t("jsShowing", { n: visiblePhotos.length });
    }
    var emptyEl = document.getElementById("galleryEmpty");
    if (emptyEl) {
      emptyEl.hidden = visiblePhotos.length !== 0;
    }
  }

  /* Fill the lightbox with the photo at the current index. */
  function renderLightbox() {
    var photo = visiblePhotos[currentIndex];
    if (!photo) {
      return;
    }
    var title = photoTitle(photo);
    var image = document.getElementById("lightboxImage");
    if (image) {
      image.src = photo.image;
      image.alt = title || t("jsPhotoAlt");
    }
    var titleEl = document.getElementById("lightboxTitle");
    if (titleEl) {
      titleEl.textContent = title;
    }
    var text = document.getElementById("lightboxText");
    if (text) {
      text.textContent = photoCaption(photo);
    }
    var counter = document.getElementById("lightboxCounter");
    if (counter) {
      counter.textContent = t("jsCounter", { current: currentIndex + 1, total: visiblePhotos.length });
    }
    var removeBtn = document.getElementById("lightboxRemove");
    if (removeBtn) {
      removeBtn.hidden = !photo.local;
    }
  }

  /* Open the lightbox on one photo and remember which tile opened it. */
  function openLightbox(index, trigger) {
    var lightbox = document.getElementById("lightbox");
    if (!lightbox || !visiblePhotos[index]) {
      return;
    }
    currentIndex = index;
    lastFocused = trigger || null;
    renderLightbox();
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    var closeBtn = lightbox.querySelector("[data-lightbox-close]");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  /* Close the lightbox and return focus to the photo tile if possible. */
  function closeLightbox() {
    var lightbox = document.getElementById("lightbox");
    if (!lightbox || lightbox.hidden) {
      return;
    }
    lightbox.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && document.body.contains(lastFocused) && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
    lastFocused = null;
  }

  /* Move to the previous or next photo and wrap around at the ends. */
  function showPhoto(step) {
    if (!visiblePhotos.length) {
      return;
    }
    currentIndex = (currentIndex + step + visiblePhotos.length) % visiblePhotos.length;
    renderLightbox();
  }

  /* Keep keyboard focus inside the open lightbox when Tab is pressed. */
  function trapFocus(event, lightbox) {
    if (event.key !== "Tab") {
      return;
    }
    var nodes = lightbox.querySelectorAll("button, [href], [tabindex]:not([tabindex=\"-1\"])");
    var focusable = Array.prototype.filter.call(nodes, function (node) {
      return !node.hidden && !node.disabled;
    });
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

  /* Remove the currently open visitor upload after the visitor confirms. */
  function removeCurrentUpload() {
    var photo = visiblePhotos[currentIndex];
    if (!photo || !photo.local) {
      return;
    }
    var confirmed = window.confirm(t("jsConfirmRemove", { title: photoTitle(photo) }));
    if (!confirmed) {
      return;
    }
    uploads = uploads.filter(function (item) {
      return item.id !== photo.id;
    });
    saveUploads();
    closeLightbox();
    renderGallery();
    setUploadStatus(t("jsRemoved"), false);
  }

  /* Show a short status line inside the upload panel. */
  function setUploadStatus(message, isError) {
    var status = document.getElementById("uploadStatus");
    if (!status) {
      return;
    }
    status.textContent = message || "";
    status.classList.toggle("is-error", Boolean(isError));
  }

  /* Show or hide the upload panel and update the toggle button state. */
  function setPanelOpen(open) {
    var panel = document.getElementById("uploadPanel");
    var toggle = document.getElementById("toggleUpload");
    if (!panel || !toggle) {
      return;
    }
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? t("uploadToggleClose") : t("uploadToggle");
    if (open) {
      var fileInput = document.getElementById("uploadFile");
      if (fileInput) {
        fileInput.focus();
      }
    }
  }

  /* Reset the upload form and preview back to their empty state. */
  function resetUploadForm() {
    var form = document.getElementById("uploadForm");
    if (form) {
      form.reset();
    }
    var preview = document.getElementById("uploadPreview");
    var previewImage = document.getElementById("uploadPreviewImage");
    var previewName = document.getElementById("uploadPreviewName");
    if (preview) {
      preview.classList.remove("has-image");
    }
    if (previewImage) {
      previewImage.src = "assets/images/gallery-1.svg";
    }
    if (previewName) {
      previewName.textContent = "";
    }
    setUploadStatus("", false);
  }

  /* Read a chosen image file as a data URL for previewing. */
  function readFileAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        resolve(String(reader.result));
      };
      reader.onerror = function () {
        reject(new Error("read-failed"));
      };
      reader.readAsDataURL(file);
    });
  }

  /* Load a data URL into an image element for resizing. */
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () {
        resolve(img);
      };
      img.onerror = function () {
        reject(new Error("image-failed"));
      };
      img.src = src;
    });
  }

  /* Shrink a large photo with a canvas so it fits in localStorage. */
  function compressImage(dataUrl, mimeType) {
    return loadImage(dataUrl).then(function (img) {
      var width = img.naturalWidth || img.width;
      var height = img.naturalHeight || img.height;
      var scale = Math.min(1, MAX_DIMENSION / Math.max(width, height));
      var targetWidth = Math.max(1, Math.round(width * scale));
      var targetHeight = Math.max(1, Math.round(height * scale));
      var canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      var ctx = canvas.getContext("2d");
      if (!ctx) {
        return dataUrl;
      }
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      var outputType = mimeType === "image/png" ? "image/jpeg" : (mimeType === "image/gif" ? "image/jpeg" : mimeType);
      if (outputType !== "image/jpeg" && outputType !== "image/webp") {
        outputType = "image/jpeg";
      }
      return canvas.toDataURL(outputType === "image/jpeg" ? "image/jpeg" : "image/webp", JPEG_QUALITY);
    });
  }

  /* Handle the photo preview when a visitor picks a file. */
  function handleFilePreview() {
    var fileInput = document.getElementById("uploadFile");
    var preview = document.getElementById("uploadPreview");
    var previewImage = document.getElementById("uploadPreviewImage");
    var previewName = document.getElementById("uploadPreviewName");
    if (!fileInput || !fileInput.files || !fileInput.files.length) {
      if (preview) {
        preview.classList.remove("has-image");
      }
      return;
    }
    var file = fileInput.files[0];
    if (ALLOWED_TYPES.indexOf(file.type) === -1) {
      setUploadStatus(t("jsBadImage"), true);
      fileInput.value = "";
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadStatus(t("jsTooLarge"), true);
      fileInput.value = "";
      return;
    }
    setUploadStatus("", false);
    readFileAsDataUrl(file).then(function (dataUrl) {
      return compressImage(dataUrl, file.type);
    }).then(function (dataUrl) {
      if (previewImage) {
        previewImage.src = dataUrl;
      }
      if (previewName) {
        previewName.textContent = t("jsReadyToSave", { name: file.name });
      }
      if (preview) {
        preview.classList.add("has-image");
      }
    }).catch(function () {
      setUploadStatus(t("jsReadFailed"), true);
    });
  }

  /* Validate and save a visitor photo from the upload form. */
  function handleUploadSubmit(event) {
    event.preventDefault();
    var fileInput = document.getElementById("uploadFile");
    var titleInput = document.getElementById("uploadTitle");
    var captionInput = document.getElementById("uploadCaption");
    if (!fileInput || !fileInput.files || !fileInput.files.length) {
      setUploadStatus(t("jsPickPhoto"), true);
      return;
    }
    var file = fileInput.files[0];
    if (ALLOWED_TYPES.indexOf(file.type) === -1) {
      setUploadStatus(t("jsBadImage"), true);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadStatus(t("jsTooLarge"), true);
      return;
    }
    var title = titleInput ? titleInput.value.trim() : "";
    var caption = captionInput ? captionInput.value.trim() : "";
    if (!title) {
      setUploadStatus(t("jsNeedName"), true);
      if (titleInput) {
        titleInput.focus();
      }
      return;
    }
    if (!caption) {
      setUploadStatus(t("jsNeedDescription"), true);
      if (captionInput) {
        captionInput.focus();
      }
      return;
    }
    if (uploads.length >= MAX_UPLOADS) {
      setUploadStatus(t("jsLimit"), true);
      return;
    }
    if (!storageAvailable()) {
      setUploadStatus(t("jsNoStorage"), true);
      return;
    }
    setUploadStatus(t("jsSaving"), false);
    readFileAsDataUrl(file).then(function (dataUrl) {
      return compressImage(dataUrl, file.type);
    }).then(function (compressed) {
      var entry = {
        id: "local-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        title: title.slice(0, 60),
        caption: caption.slice(0, 160),
        image: compressed,
        createdAt: Date.now(),
        local: true
      };
      var nextUploads = [entry].concat(uploads).slice(0, MAX_UPLOADS);
      var previous = uploads;
      uploads = nextUploads;
      if (!saveUploads()) {
        uploads = previous;
        setUploadStatus(t("jsStorageFull"), true);
        return;
      }
      resetUploadForm();
      setPanelOpen(false);
      setUploadStatus("", false);
      renderGallery();
      var grid = document.getElementById("galleryGrid");
      if (grid) {
        var newText = document.createElement("p");
        newText.className = "sr-only";
        newText.setAttribute("role", "status");
        newText.textContent = t("jsSavedSr");
        document.body.appendChild(newText);
        window.setTimeout(function () {
          if (newText.parentNode) {
            newText.parentNode.removeChild(newText);
          }
        }, 1500);
      }
    }).catch(function () {
      setUploadStatus(t("jsSaveFailed"), true);
    });
  }

  /* Start the gallery page: tiles, lightbox and upload controls. */
  function initGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) {
      return;
    }

    loadUploads();
    renderGallery();

    grid.addEventListener("click", function (event) {
      var tile = event.target.closest("[data-photo-index]");
      if (tile) {
        openLightbox(Number(tile.getAttribute("data-photo-index")), tile);
      }
    });

    var toggleBtn = document.getElementById("toggleUpload");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        var panel = document.getElementById("uploadPanel");
        setPanelOpen(Boolean(panel && panel.hidden));
      });
    }

    var cancelBtn = document.getElementById("cancelUpload");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        resetUploadForm();
        setPanelOpen(false);
        if (toggleBtn) {
          toggleBtn.focus();
        }
      });
    }

    var fileInput = document.getElementById("uploadFile");
    if (fileInput) {
      fileInput.addEventListener("change", handleFilePreview);
    }

    var uploadForm = document.getElementById("uploadForm");
    if (uploadForm) {
      uploadForm.addEventListener("submit", handleUploadSubmit);
    }

    var lightbox = document.getElementById("lightbox");
    if (!lightbox) {
      return;
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target.closest("[data-lightbox-close]") || event.target === lightbox) {
        closeLightbox();
      }
    });

    var prevBtn = document.getElementById("lightboxPrev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showPhoto(-1);
      });
    }

    document.addEventListener("family:languagechange", function () {
      var panel = document.getElementById("uploadPanel");
      var toggle = document.getElementById("toggleUpload");
      if (panel && toggle) {
        toggle.textContent = panel.hidden ? t("uploadToggle") : t("uploadToggleClose");
      }
      renderGallery();
      if (lightbox && !lightbox.hidden) {
        renderLightbox();
      }
    });

    var nextBtn = document.getElementById("lightboxNext");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showPhoto(1);
      });
    }

    var removeBtn = document.getElementById("lightboxRemove");
    if (removeBtn) {
      removeBtn.addEventListener("click", removeCurrentUpload);
    }

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showPhoto(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPhoto(-1);
      } else {
        trapFocus(event, lightbox);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initGallery);
  } else {
    initGallery();
  }
})();
