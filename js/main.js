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
  var LANG_KEY = "family-language";

  /* English and Sindhi text for every shared and visible page label. */
  var translations = {
    en: {
      skip: "Skip to main content",
      brandTagline: "Rooted in love",
      navHome: "Home",
      navGallery: "Gallery",
      navAbout: "About",
      footerAbout: "Rooted in love, growing through generations. A small home online for our family stories.",
      footerExplore: "Explore",
      footerMore: "More",
      footerRights: "The Heritage Family. All rights reserved.",
      footerMade: "Made with love for our family.",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      langSwitchLabel: "Switch language",
      galleryDocTitle: "Gallery | Family Heritage",
      galleryEyebrow: "Our Memories",
      galleryHeading: "Photo Gallery",
      galleryIntro: "Moments from our events, weddings, Eid celebrations and family trips. Select any photo to open the viewer.",
      uploadToggle: "Add Your Photo",
      uploadToggleClose: "Close Upload",
      uploadEyebrow: "Share a Memory",
      uploadHeading: "Add a photo to this browser",
      uploadPrivacy: "Your photo stays on this device only. It is stored in this browser and is never uploaded to a server or shared with anyone. You can remove it at any time from the photo viewer.",
      uploadChoose: "Choose a photo (JPG, PNG, WEBP or GIF, up to 8 MB)",
      uploadName: "Name",
      uploadNamePlaceholder: "For example: Eid lunch at home",
      uploadDescription: "Description",
      uploadDescriptionPlaceholder: "Write a description of this memory",
      uploadHint: "Photos are resized to a smaller size and saved in this browser. Up to 12 of your own photos can be stored.",
      uploadSave: "Save Photo",
      uploadCancel: "Cancel",
      uploadPreviewAlt: "Photo preview",
      galleryCountAll: "Showing all photos",
      emptyTitle: "No photos yet",
      emptyText: "New family memories will appear here soon.",
      galleryNoscript: "Please turn on JavaScript in your browser to see the photo gallery.",
      lightboxName: "Photo name",
      lightboxDescription: "Photo description",
      lightboxPrev: "Previous",
      lightboxNext: "Next",
      lightboxClose: "Close",
      lightboxRemove: "Remove my photo",
      jsShowing: "Showing {n} photos",
      jsOpenPhoto: "Open photo: {title}",
      jsPhotoAlt: "Family photo",
      jsBadgeYourUpload: "Your upload",
      jsCounter: "{current} of {total}",
      jsPickPhoto: "Please choose a photo first.",
      jsBadImage: "Please choose a JPG, PNG, WEBP or GIF image.",
      jsTooLarge: "That photo is larger than 8 MB. Please choose a smaller one.",
      jsNeedName: "Please add a name for the photo.",
      jsNeedDescription: "Please add a description for the photo.",
      jsLimit: "You can save up to 12 photos in this browser. Remove one before adding another.",
      jsNoStorage: "This browser is blocking local storage, so photos cannot be saved here.",
      jsSaving: "Saving your photo...",
      jsStorageFull: "This browser has no room to save the photo. Try a smaller image or remove an old upload.",
      jsSavedSr: "Photo saved in this browser.",
      jsSaveFailed: "This image could not be saved. Please try another photo.",
      jsReadFailed: "This image could not be read. Please try another photo.",
      jsReadyToSave: "{name} - ready to save",
      jsRemoved: "Photo removed from this browser.",
      jsConfirmRemove: "Remove \"{title}\" from this browser? This cannot be undone.",
      aboutDocTitle: "About | Family Heritage",
      aboutEyebrow: "Who We Are",
      aboutHeading: "About Our Family",
      aboutIntro: "A short look at our story, the values we share and the small website that keeps our memories together.",
      aboutStoryEyebrow: "Our Story",
      aboutStoryHeading: "A family built on small moments",
      aboutStoryP1: "Our family began with a small home, a few belongings and a great deal of hope. Over the years the family grew, the home grew with it, and new traditions were added along the way.",
      aboutStoryP2: "What has stayed the same is the way we care for each other. Sunday meals, long phone calls, celebrations that fill the house and quiet help when someone needs it. These are the moments that hold us together.",
      aboutStoryP3: "This website is our way of keeping those moments safe and sharing them with every member of the family, wherever they may be.",
      aboutSiteEyebrow: "About This Website",
      aboutSiteHeading: "Built with love by the family",
      aboutSiteP1: "This site is a simple, free family project made with plain HTML, CSS and JavaScript. It has no backend, no database and no tracking, and it can be hosted for free on GitHub Pages.",
      aboutSiteP2: "All names, photos and stories on this website are placeholders. No phone numbers, addresses or private details are published here. Guestbook messages stay only in each visitor's own browser.",
      aboutValuesEyebrow: "What Matters To Us",
      aboutValuesHeading: "Our Family Values",
      value1Title: "Love and Respect",
      value1Text: "We listen to each other, honour our elders and make room for every voice at the table.",
      value2Title: "Togetherness",
      value2Text: "We make time for each other, celebrate together and share the good days and the hard ones.",
      value3Title: "Kindness",
      value3Text: "Small acts of care, a warm meal and a helping hand are the habits we pass on.",
      value4Title: "Remembrance",
      value4Text: "We keep our stories alive by retelling them, writing them down and sharing them with the next generation."
    },
    sd: {
      skip: "مکيه مواد تي وڃو",
      brandTagline: "محبت ۾ پاڙون",
      navHome: "مُک صفحو",
      navGallery: "گيلري",
      navAbout: "اسان بابت",
      footerAbout: "محبت ۾ پاڙون، نسلن تائين وڌندڙ. اسان جي خانداني ڪهاڻين لاءِ هڪ ننڍو گهر آنلائين.",
      footerExplore: "ڏسو",
      footerMore: "وڌيڪ",
      footerRights: "هيريٽيج فيملي. سڀ حق محفوظ آهن.",
      footerMade: "اسان جي خاندان لاءِ پيار سان ٺاهيل.",
      themeToDark: "ڊارڪ موڊ ڏانهن تبديل ڪريو",
      themeToLight: "لائيٽ موڊ ڏانهن تبديل ڪريو",
      langSwitchLabel: "ٻولي تبديل ڪريو",
      galleryDocTitle: "گيلري | فيملي هيريٽيج",
      galleryEyebrow: "اسان جون يادگيريون",
      galleryHeading: "تصويرن جي گيلري",
      galleryIntro: "اسان جي تقريبن، شادين، عيد جي خوشين ۽ خانداني سفرن جا لمحا. ڪا به تصوير کولي ڏسڻ لاءِ چونڊيو.",
      uploadToggle: "پنهنجي تصوير شامل ڪريو",
      uploadToggleClose: "اپلوڊ بند ڪريو",
      uploadEyebrow: "يادگيري ونڊ ڪريو",
      uploadHeading: "هن براؤزر ۾ تصوير شامل ڪريو",
      uploadPrivacy: "توهان جي تصوير صرف هن ڊوائيس تي رهي ٿي. اها هن براؤزر ۾ محفوظ ٿئي ٿي ۽ ڪڏهن به ڪنهن سرور تي اپلوڊ يا ٻئي ڪنهن سان شيئر نه ٿئي ٿي. توهان ان کي ڪنهن به وقت تصوير جي ويوئر مان هٽائي سگهو ٿا.",
      uploadChoose: "تصوير چونڊيو (JPG، PNG، WEBP يا GIF، 8 MB تائين)",
      uploadName: "نالو",
      uploadNamePlaceholder: "مثال طور: گهر تي عيد جو کاڌو",
      uploadDescription: "تفصيل",
      uploadDescriptionPlaceholder: "هن يادگيري جو تفصيل لکو",
      uploadHint: "تصويرون ننڍي سائيز ۾ تبديل ڪري هن براؤزر ۾ محفوظ ڪيون وينديون آهن. توهان جون 12 تصويرون محفوظ ٿي سگهن ٿيون.",
      uploadSave: "تصوير محفوظ ڪريو",
      uploadCancel: "رد ڪريو",
      uploadPreviewAlt: "تصوير جو پيش نظارو",
      galleryCountAll: "سڀ تصويرون ڏيکاريل",
      emptyTitle: "اڃا ڪا تصوير ناهي",
      emptyText: "نئين خانداني يادگيري جلد هتي ظاهر ٿيندي.",
      galleryNoscript: "تصويرن جي گيلري ڏسڻ لاءِ مهرباني ڪري پنهنجي براؤزر ۾ JavaScript آن ڪريو.",
      lightboxName: "تصوير جو نالو",
      lightboxDescription: "تصوير جو تفصيل",
      lightboxPrev: "پويون",
      lightboxNext: "اڳيون",
      lightboxClose: "بند ڪريو",
      lightboxRemove: "منهنجي تصوير هٽايو",
      jsShowing: "ڏيکاريل {n} تصويرون",
      jsOpenPhoto: "تصوير کوليو: {title}",
      jsPhotoAlt: "خانداني تصوير",
      jsBadgeYourUpload: "توهان جي اپلوڊ",
      jsCounter: "{current} مان {total}",
      jsPickPhoto: "مهرباني ڪري پهريان تصوير چونڊيو.",
      jsBadImage: "مهرباني ڪري JPG، PNG، WEBP يا GIF تصوير چونڊيو.",
      jsTooLarge: "اها تصوير 8 MB کان وڏي آهي. مهرباني ڪري ننڍي تصوير چونڊيو.",
      jsNeedName: "مهرباني ڪري تصوير لاءِ نالو لکو.",
      jsNeedDescription: "مهرباني ڪري تصوير لاءِ تفصيل لکو.",
      jsLimit: "توهان هن براؤزر ۾ وڌ ۾ وڌ 12 تصويرون محفوظ ڪري سگهو ٿا. نئين شامل ڪرڻ کان اڳ هڪ هٽايو.",
      jsNoStorage: "هي براؤزر لوڪل اسٽوريج کي بلاڪ ڪري رهيو آهي، تنهن ڪري تصويرون هتي محفوظ نه ٿي سگهن ٿيون.",
      jsSaving: "توهان جي تصوير محفوظ ٿي رهي آهي...",
      jsStorageFull: "هن براؤزر ۾ تصوير محفوظ ڪرڻ لاءِ جڳهه ناهي. ننڍي تصوير آزمايو يا پراڻو اپلوڊ هٽايو.",
      jsSavedSr: "تصوير هن براؤزر ۾ محفوظ ٿي وئي.",
      jsSaveFailed: "هي تصوير محفوظ نه ٿي سگهي. مهرباني ڪري ٻي تصوير آزمايو.",
      jsReadFailed: "هي تصوير پڙهي نه سگهجي. مهرباني ڪري ٻي تصوير آزمايو.",
      jsReadyToSave: "{name} - محفوظ ڪرڻ لاءِ تيار",
      jsRemoved: "تصوير هن براؤزر مان هٽائي وئي.",
      jsConfirmRemove: "ڇا \"{title}\" هن براؤزر مان هٽائجي؟ اهو واپس نه ٿي سگهندو.",
      aboutDocTitle: "اسان بابت | فيملي هيريٽيج",
      aboutEyebrow: "اسان ڪير آهيون",
      aboutHeading: "اسان جي خاندان بابت",
      aboutIntro: "اسان جي ڪهاڻي، ونڊيل قدرن ۽ ان ننڍي ويب سائيٽ تي هڪ مختصر نظر، جيڪا اسان جون يادگيريون گڏ رکي ٿي.",
      aboutStoryEyebrow: "اسان جي ڪهاڻي",
      aboutStoryHeading: "ننڍن لمحن تي ٻڌل هڪ خاندان",
      aboutStoryP1: "اسان جي خاندان جي شروعات هڪ ننڍي گهر، ڪجهه سامان ۽ تمام گهڻي اميد سان ٿي. سالن ۾ خاندان وڌيو، گهر به ان سان گڏ وڌيو ۽ رستي ۾ نيون روايتون شامل ٿيون.",
      aboutStoryP2: "جيڪو ساڳيو رهيو آهي اهو آهي هڪ ٻئي جي سنڀال ڪرڻ جو طريقو. آچر جا کاڌا، ڊگهيون فون ڪالز، گهر ڀريندڙ خوشيون ۽ جڏهن ڪنهن کي ضرورت هجي تڏهن خاموش مدد. اهي ئي لمحا آهن جيڪي اسان کي گڏ رکن ٿا.",
      aboutStoryP3: "هي ويب سائيٽ انهن لمحن کي محفوظ رکڻ ۽ خاندان جي هر فرد سان شيئر ڪرڻ جو اسان جو طريقو آهي، جتي به هجن.",
      aboutSiteEyebrow: "هن ويب سائيٽ بابت",
      aboutSiteHeading: "خاندان طرفان پيار سان ٺاهيل",
      aboutSiteP1: "هي سائيٽ هڪ سادي، مفت خانداني پروجيڪٽ آهي جيڪو سادي HTML، CSS ۽ JavaScript سان ٺاهيو ويو آهي. ان ۾ ڪو به بيڪ اينڊ، ڊيٽابيس يا ٽريڪنگ ناهي ۽ ان کي GitHub Pages تي مفت هوسٽ ڪري سگهجي ٿو.",
      aboutSiteP2: "هن ويب سائيٽ تي سڀ نالا، تصويرون ۽ ڪهاڻيون نموني طور آهن. هتي ڪو به فون نمبر، پتو يا ذاتي تفصيل شايع نه ڪيو ويو آهي. گيسٽ بڪ جا پيغام صرف هر دوري ڪندڙ جي پنهنجي براؤزر ۾ رهن ٿا.",
      aboutValuesEyebrow: "اسان لاءِ ڇا اهم آهي",
      aboutValuesHeading: "اسان جا خانداني قدر",
      value1Title: "پيار ۽ عزت",
      value1Text: "اسان هڪ ٻئي جي ڳالهه ٻڌون ٿا، وڏن جي عزت ڪريون ٿا ۽ ميز تي هر آواز لاءِ جڳهه رکون ٿا.",
      value2Title: "گڏ رهڻ",
      value2Text: "اسان هڪ ٻئي لاءِ وقت ڪڍون ٿا، گڏ خوشيون ملهائون ٿا ۽ سٺا ۽ ڏکيا ڏينهن گڏ ونڊيون ٿا.",
      value3Title: "مهرباني",
      value3Text: "سنڀال جا ننڍا عمل، گرم کاڌو ۽ مدد ڪندڙ هٿ اهي عادتون آهن جيڪي اسان اڳتي وڌايون ٿا.",
      value4Title: "يادگيري",
      value4Text: "اسان پنهنجون ڪهاڻيون ٻيهر ٻڌائي، لکي ۽ ايندڙ نسل سان شيئر ڪري زنده رکون ٿا."
    }
  };

  var currentLang = "en";
  try {
    currentLang = localStorage.getItem(LANG_KEY) === "sd" ? "sd" : "en";
  } catch (error) {
    currentLang = "en";
  }

  /* Look up a translated string and fill in any {placeholders}. */
  function translateText(key, vars) {
    var dict = translations[currentLang] || translations.en;
    var value = dict[key];
    if (value == null) {
      value = translations.en[key];
    }
    if (value == null) {
      return key;
    }
    return String(value).replace(/\{(\w+)\}/g, function (match, name) {
      return vars && vars[name] != null ? String(vars[name]) : match;
    });
  }

  /* Update the theme button label in the active language. */
  function updateThemeButtonLabel() {
    var button = document.getElementById("themeToggle");
    if (!button) {
      return;
    }
    var isDark = root.getAttribute("data-theme") === "dark";
    var label = translateText(isDark ? "themeToLight" : "themeToDark");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  /* Apply all translations, language and text direction to the page. */
  function applyLanguage() {
    var hasLanguageUI = document.getElementById("langToggle") || document.querySelector("[data-i18n]");
    if (!hasLanguageUI) {
      return;
    }
    root.setAttribute("lang", currentLang === "sd" ? "sd" : "en");
    root.setAttribute("dir", currentLang === "sd" ? "rtl" : "ltr");
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      element.textContent = translateText(element.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      element.setAttribute("placeholder", translateText(element.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      element.setAttribute("aria-label", translateText(element.getAttribute("data-i18n-aria-label")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (element) {
      element.setAttribute("alt", translateText(element.getAttribute("data-i18n-alt")));
    });
    var langButton = document.getElementById("langToggle");
    if (langButton) {
      langButton.textContent = currentLang === "sd" ? "English" : "سنڌي";
    }
    updateThemeButtonLabel();
    try {
      document.dispatchEvent(new CustomEvent("family:languagechange", { detail: { lang: currentLang } }));
    } catch (error) {
      /* Older browsers may not support CustomEvent; translations still apply. */
    }
  }

  /* Change the language, remember it and redraw the translated page. */
  function setLanguage(lang) {
    currentLang = lang === "sd" ? "sd" : "en";
    try {
      localStorage.setItem(LANG_KEY, currentLang);
    } catch (error) {
      /* If storage is blocked, the language still changes for this visit. */
    }
    applyLanguage();
  }

  /* Expose translation helpers so page scripts such as gallery.js can use them. */
  window.FAMILY_I18N = {
    t: translateText,
    getLang: function () {
      return currentLang;
    },
    setLang: setLanguage
  };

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
      button.setAttribute("aria-pressed", String(theme === "dark"));
      updateThemeButtonLabel();
    }
  }

  /* Set up the language button shared by the visible pages. */
  function initLanguage() {
    applyLanguage();
    var button = document.getElementById("langToggle");
    if (!button) {
      return;
    }
    button.addEventListener("click", function () {
      setLanguage(currentLang === "sd" ? "en" : "sd");
      button.focus();
    });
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
    initLanguage();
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
