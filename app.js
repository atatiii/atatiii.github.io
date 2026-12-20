"use strict";

/* ==========================================
   CONTACT CONFIGURATION

   Replace these placeholders before publishing.
   Telegram username should not include @.

   Example format:
   email: "name@domain.com",
   telegram: "your_telegram_username"
   ========================================== */

const CONFIG = {
  email: "amiralitahmasebi2@gmail.com",
  telegram: "Amirali_atat",
  defaultLanguage: "en",
  storageKey: "amirali-portfolio-language"
};

/* ==========================================
   Localized document metadata
   ========================================== */

const META = {
  en: {
    title:
      "Amirali Tahmasebi | Python Automation Developer",

    description:
      "Python automation developer building Telegram bots, " +
      "custom WooCommerce plugins, and internal web applications.",

    emailSubject: "Project inquiry",

    contactUnavailable:
      "Contact details have not been configured yet.",

    navigation: "Main navigation",

    languageSelector: "Select language"
  },

  fa: {
    title:
      "امیرعلی طهماسبی | توسعه‌دهنده پایتون و اتوماسیون",

    description:
      "طراحی ربات تلگرام، توسعه افزونه اختصاصی ووکامرس، " +
      "اتوماسیون با پایتون و ساخت پنل‌های مدیریتی تحت وب.",

    emailSubject: "درخواست همکاری در پروژه",

    contactUnavailable:
      "اطلاعات تماس هنوز تنظیم نشده است.",

    navigation: "منوی اصلی",

    languageSelector: "انتخاب زبان"
  }
};

/* ==========================================
   DOM references
   ========================================== */

const root = document.documentElement;

const languageButtons = document.querySelectorAll(
  "[data-language]"
);

const contactButtons = document.querySelectorAll(
  "[data-contact]"
);

const descriptionMeta = document.querySelector(
  'meta[name="description"]'
);

const navigation = document.querySelector(".nav-links");

const languageSwitch = document.querySelector(
  ".language-switch"
);

const yearElement = document.getElementById("year");

let transitionTimer;

/* ==========================================
   Language persistence
   ========================================== */

function getSavedLanguage() {
  try {
    const savedLanguage = localStorage.getItem(
      CONFIG.storageKey
    );

    if (savedLanguage === "en" || savedLanguage === "fa") {
      return savedLanguage;
    }
  } catch {
    // The website still works if storage is unavailable.
  }

  return CONFIG.defaultLanguage;
}

function saveLanguage(language) {
  try {
    localStorage.setItem(
      CONFIG.storageKey,
      language
    );
  } catch {
    // Ignore restricted browser storage.
  }
}

/* ==========================================
   Contact configuration
   ========================================== */

function getEmailLink(language) {
  const email = CONFIG.email.trim();

  const isConfigured =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isConfigured) {
    return null;
  }

  const subject = encodeURIComponent(
    META[language].emailSubject
  );

  return `mailto:${email}?subject=${subject}`;
}

function getTelegramLink() {
  const username = CONFIG.telegram
    .trim()
    .replace(/^@/, "");

  const isConfigured =
    /^[A-Za-z0-9_]{5,32}$/.test(username);

  if (!isConfigured) {
    return null;
  }

  return `https://t.me/${username}`;
}

function updateContactLinks(language) {
  const links = {
    email: getEmailLink(language),
    telegram: getTelegramLink()
  };

  contactButtons.forEach((button) => {
    const contactType = button.dataset.contact;
    const link = links[contactType];

    if (link) {
      button.setAttribute("href", link);
      button.removeAttribute("aria-disabled");
      button.removeAttribute("title");
      button.removeAttribute("tabindex");
    } else {
      button.removeAttribute("href");
      button.setAttribute("aria-disabled", "true");
      button.setAttribute("tabindex", "-1");

      button.setAttribute(
        "title",
        META[language].contactUnavailable
      );
    }
  });
}

/* ==========================================
   Language switching
   ========================================== */

function setLanguage(language, animate = true) {
  if (language !== "en" && language !== "fa") {
    language = CONFIG.defaultLanguage;
  }

  const isPersian = language === "fa";

  const direction = isPersian ? "rtl" : "ltr";

  if (animate) {
    document.body.classList.remove("language-changing");

    // Restart the animation on repeated language changes.
    void document.body.offsetWidth;
  }

  root.setAttribute("lang", language);
  root.setAttribute("dir", direction);

  document.title = META[language].title;

  if (descriptionMeta) {
    descriptionMeta.setAttribute(
      "content",
      META[language].description
    );
  }

  if (navigation) {
    navigation.setAttribute(
      "aria-label",
      META[language].navigation
    );
  }

  if (languageSwitch) {
    languageSwitch.setAttribute("role", "group");

    languageSwitch.setAttribute(
      "aria-label",
      META[language].languageSelector
    );
  }

  languageButtons.forEach((button) => {
    const isActive =
      button.dataset.language === language;

    button.classList.toggle("active", isActive);

    button.setAttribute(
      "aria-pressed",
      String(isActive)
    );
  });

  // Optional localized alt text for future screenshots.
  document.querySelectorAll("[data-alt-en]").forEach((image) => {
    const alt = isPersian
      ? image.dataset.altFa
      : image.dataset.altEn;

    image.alt = alt || image.dataset.altEn || "";
  });

  updateContactLinks(language);
  saveLanguage(language);

  if (animate) {
    document.body.classList.add("language-changing");

    clearTimeout(transitionTimer);

    transitionTimer = setTimeout(() => {
      document.body.classList.remove("language-changing");
    }, 260);
  }
}

/* ==========================================
   Event listeners
   ========================================== */

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedLanguage = button.dataset.language;

    if (selectedLanguage === root.lang) {
      return;
    }

    setLanguage(selectedLanguage);
  });
});

/* ==========================================
   Initialization
   ========================================== */

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

setLanguage(getSavedLanguage(), false);

/* ==========================================
   Screenshot lightbox
   ========================================== */

(function initScreenshotLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");

  if (
    !(lightbox instanceof HTMLDialogElement) ||
    !(lightboxImage instanceof HTMLImageElement) ||
    !lightboxCaption
  ) {
    return;
  }

  let activeTrigger = null;

  function getLocalizedCaption(image) {
    const isPersian = root.lang === "fa";
    return (
      (isPersian ? image.dataset.altFa : image.dataset.altEn) ||
      image.alt ||
      ""
    );
  }

  function openLightbox(image) {
    if (!image.classList.contains("is-zoomable")) {
      return;
    }

    const caption = getLocalizedCaption(image);
    activeTrigger = image;

    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = caption;
    lightboxCaption.textContent = caption;

    if (lightboxClose) {
      lightboxClose.setAttribute(
        "aria-label",
        root.lang === "fa"
          ? "بستن پیش‌نمایش تصویر"
          : "Close image preview"
      );
    }

    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  function enableZoom(image) {
    if (
      image.style.display === "none" ||
      image.naturalWidth === 0
    ) {
      return;
    }

    image.classList.add("is-zoomable");
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "button");
  }

  function disableZoom(image) {
    image.classList.remove("is-zoomable");
    image.removeAttribute("tabindex");
    image.removeAttribute("role");
  }

  document
    .querySelectorAll(".screenshot-frame img")
    .forEach((image) => {
      if (image.complete) {
        if (image.naturalWidth > 0) {
          enableZoom(image);
        } else {
          disableZoom(image);
        }
      } else {
        image.addEventListener("load", () => enableZoom(image), {
          once: true
        });
      }

      image.addEventListener("error", () => disableZoom(image));

      image.addEventListener("click", () => openLightbox(image));

      image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(image);
        }
      });
    });

  // Fallback light-dismiss for browsers without native closedby="any"
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = lightbox.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    lightbox.addEventListener("pointerdown", (event) => {
      pressedOutside = isOutside(event);
    });

    lightbox.addEventListener("pointerup", (event) => {
      if (pressedOutside && isOutside(event)) {
        lightbox.close();
      }
      pressedOutside = false;
    });
  }

  lightbox.addEventListener("close", () => {
    lightbox.returnValue = "";
    lightboxImage.removeAttribute("src");
    lightboxImage.alt = "";

    if (
      activeTrigger &&
      activeTrigger.isConnected &&
      document.activeElement !== activeTrigger
    ) {
      activeTrigger.focus();
    }

    activeTrigger = null;
  });
})();
