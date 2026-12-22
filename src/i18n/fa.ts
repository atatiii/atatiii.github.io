import type { UiDictionary } from "./en";

/* Persian UI dictionary.
   ZWNJ (U+200C) is written explicitly as \u200c in compound words
   (e.g. پروژه\u200cها، می\u200cسازم، توسعه\u200cدهنده). */

const faNumber = new Intl.NumberFormat("fa-IR");

export const FA: UiDictionary = {
  common: {
    skipToContent: "رفتن به محتوای اصلی",
    brandLabel: "امیرعلی طهماسبی — atatiii",
    backToTop: "بازگشت به بالا",
    loading: "در حال بارگذاری…",
    close: "بستن",
    opensInNewTab: "(در زبانه جدید باز می\u200cشود)",
    copyright: "امیرعلی طهماسبی · atatiii",
    builtWith: "ساخته\u200cشده با React، TypeScript و Tailwind CSS",
    statusOnline: "سیستم آنلاین",
  },

  nav: {
    label: "منوی اصلی",
    home: "خانه",
    projects: "پروژه\u200cها",
    about: "درباره من",
    contact: "تماس",
    openMenu: "باز کردن منو",
    closeMenu: "بستن منو",
    menuTitle: "منو",
  },

  toggles: {
    theme: {
      label: "پوسته رنگی",
      light: "حالت روشن",
      dark: "حالت تیره",
      switchToLight: "تغییر به حالت روشن",
      switchToDark: "تغییر به حالت تیره",
    },
    sound: {
      label: "جلوه\u200cهای صوتی",
      on: "صدا روشن",
      off: "صدا خاموش",
      enable: "فعال\u200cسازی جلوه\u200cهای صوتی",
      disable: "بی\u200cصدا کردن جلوه\u200cهای صوتی",
    },
    language: {
      label: "انتخاب زبان",
      switchToOther: "تغییر زبان به انگلیسی",
    },
  },

  home: {
    eyebrow: "امیرعلی طهماسبی · نمونه\u200cکارهای توسعه\u200cدهنده",
    titleLines: ["توسعه\u200cدهنده", "اتوماسیون", "پایتون"],
    ctaPrimary: "مشاهده پروژه\u200cها",
    ctaSecondary: "ارتباط با من",
    servicesLabel: "خدمات",
    servicesTitle: "چه چیزهایی می\u200cسازم",
    servicesDescription:
      "راهکارهای نرم\u200cافزاری برای کارهایی که نباید هر بار به\u200cصورت دستی انجام شوند.",
    featuredLabel: "پروژه\u200cها",
    featuredTitle: "پروژه\u200cهای منتخب",
    featuredDescription:
      "نگاهی نزدیک\u200cتر به چالش\u200cهایی که روی آن\u200cها کار کرده\u200cام و ابزارهایی که برای حل آن\u200cها ساخته\u200cام.",
    viewAll: "مشاهده همه پروژه\u200cها",
  },

  projects: {
    label: "پروژه\u200cها",
    title: "پروژه\u200cهای منتخب",
    description:
      "نگاهی نزدیک\u200cتر به چالش\u200cهایی که روی آن\u200cها کار کرده\u200cام و ابزارهایی که برای حل آن\u200cها ساخته\u200cام.",
    filtersLabel: "فیلتر پروژه\u200cها بر اساس دسته\u200cبندی",
    filters: {
      all: "همه",
      fullstack: "فول\u200cاستک",
      automation: "اتوماسیون",
      creative: "خلاقانه",
    },
    resultCount: (count: number): string => `${faNumber.format(count)} پروژه`,
    empty: "هنوز پروژه\u200cای در این دسته\u200cبندی وجود ندارد.",
    privateSource: "سورس خصوصی",
    publicRepo: "مشاهده مخزن کد",
    liveDemo: "نسخه نمایشی",
    viewCaseStudy: "مشاهده جزئیات پروژه",
    noScreenshot: "تصویر به\u200cزودی اضافه می\u200cشود",
  },

  projectDetail: {
    backToProjects: "بازگشت به پروژه\u200cها",
    overview: "نمای کلی",
    year: "سال",
    category: "دسته\u200cبندی",
    stack: "تکنولوژی\u200cها",
    source: "سورس",
    private: "خصوصی",
    public: "عمومی",
    visitRepo: "مشاهده در گیت\u200cهاب",
    visitLive: "باز کردن نسخه نمایشی",
    nextProject: "پروژه بعدی",
    previousProject: "پروژه قبلی",
    screenshotHint: "برای بزرگ\u200cنمایی کلیک کنید",
    lightboxClose: "بستن پیش\u200cنمایش تصویر",
    notFoundTitle: "پروژه پیدا نشد",
    notFoundBody: "پروژه\u200cای با این نشانی وجود ندارد.",
  },

  about: {
    label: "درباره من",
    title: "درباره من",
    intro:
      "تمرکز من روی اتوماسیون کاربردی و قابل نگهداری است: ربات\u200cهای تلگرام، ابزارهای ووکامرس و داشبوردهای داخلی فارسی و راست\u200cچین که بر اساس کارهای روزمره واقعی ساخته می\u200cشوند.",
    approachTitle: "روش کار من",
    approach: [
      "پیش از کدنویسی، فرایند کاری را دقیق و شفاف می\u200cکنم.",
      "کار را در بخش\u200cهای کوچک و قابل آزمون تحویل می\u200cدهم.",
      "ابزارها را محلی، سبک و قابل نگهداری نگه می\u200cدارم.",
    ],
    servicesTitle: "چه چیزهایی می\u200cسازم",
    stackLabel: "تکنولوژی\u200cها",
    stackTitle: "ابزارهای من",
    stackDescription:
      "تکنولوژی\u200cهایی که برای ساخت ربات\u200cها، اتصال سرویس\u200cها و خودکارسازی فرایندها استفاده می\u200cکنم.",
    featured: "اصلی",
  },

  contact: {
    label: "تماس",
    emailLabel: "ایمیل",
    telegramLabel: "تلگرام",
    githubLabel: "گیت\u200cهاب",
    copyEmail: "کپی ایمیل",
    copied: "کپی شد!",
    availabilityLabel: "وضعیت همکاری",
  },

  notFound: {
    code: "404",
    title: "صفحه پیدا نشد",
    body: "صفحه\u200cای که دنبال آن هستید وجود ندارد یا جابه\u200cجا شده است.",
    cta: "بازگشت به خانه",
    ctaProjects: "مشاهده پروژه\u200cها",
  },

  pageTitles: {
    home: "خانه",
    projects: "پروژه\u200cها",
    about: "درباره من",
    contact: "تماس",
    notFound: "صفحه پیدا نشد",
  },
};
