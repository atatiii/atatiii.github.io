export type Language = "en" | "fa";

export interface LocalizedText {
  readonly en: string;
  readonly fa: string;
}

export interface SiteConfig {
  readonly brand: string;
  readonly owner: LocalizedText;
  readonly role: LocalizedText;
  readonly specialties: readonly LocalizedText[];
  readonly heroDescription: LocalizedText;
  readonly email: string;
  readonly telegram: string;
  readonly github: string;
  readonly defaultLanguage: Language;
  readonly storageKey: string;
  readonly availability: {
    readonly isAvailable: boolean;
    readonly label: LocalizedText;
  };
}

export interface LocalizedSiteMeta {
  readonly title: string;
  readonly description: string;
  readonly emailSubject: string;
  readonly contactUnavailable: string;
  readonly navigation: string;
  readonly languageSelector: string;
}

export const SITE_CONFIG: SiteConfig = {
  brand: "atatiii",
  owner: {
    en: "Amirali Tahmasebi",
    fa: "امیرعلی طهماسبی",
  },
  role: {
    en: "Python Automation Developer",
    fa: "توسعه‌دهنده اتوماسیون پایتون",
  },
  specialties: [
    { en: "Telegram Bots", fa: "ربات‌های تلگرام" },
    { en: "WooCommerce", fa: "ووکامرس" },
  ],
  heroDescription: {
    en: "I'm Amirali Tahmasebi (atatiii). I build Python tools that take repetitive work off your hands — from Telegram bots and custom WooCommerce plugins to internal web applications.",
    fa: "من امیرعلی طهماسبی (atatiii) هستم. با پایتون ابزارهایی می‌سازم که کارهای تکراری را خودکار می‌کنند؛ از ربات‌های تلگرام و افزونه‌های اختصاصی ووکامرس گرفته تا نرم‌افزارهای تحت وب اختصاصی کسب‌وکار.",
  },
  email: "amiralitahmasebi2@gmail.com",
  telegram: "Amirali_atat",
  github: "https://github.com/atatiii",
  defaultLanguage: "en",
  storageKey: "amirali-portfolio-language",
  availability: {
    isAvailable: true,
    label: {
      en: "Available for freelance & automation projects",
      fa: "آماده همکاری در پروژه‌های فریلنسری و اتوماسیون",
    },
  },
};

export const SITE_META: Record<Language, LocalizedSiteMeta> = {
  en: {
    title: "Amirali Tahmasebi | Python Automation Developer",
    description:
      "Python automation developer building Telegram bots, custom WooCommerce plugins, and internal web applications.",
    emailSubject: "Project inquiry",
    contactUnavailable: "Contact details have not been configured yet.",
    navigation: "Main navigation",
    languageSelector: "Select language",
  },
  fa: {
    title: "امیرعلی طهماسبی | توسعه‌دهنده پایتون و اتوماسیون",
    description:
      "طراحی ربات تلگرام، توسعه افزونه اختصاصی ووکامرس، اتوماسیون با پایتون و ساخت پنل‌های مدیریتی تحت وب.",
    emailSubject: "درخواست همکاری در پروژه",
    contactUnavailable: "اطلاعات تماس هنوز تنظیم نشده است.",
    navigation: "منوی اصلی",
    languageSelector: "انتخاب زبان",
  },
};

export const CONTACT_COPY = {
  heading: {
    en: "What can I automate for you?",
    fa: "چه کاری را برایتان خودکار کنم؟",
  },
  description: {
    en: "Have a project in mind or a repetitive task taking up too much time? Tell me about it.",
    fa: "پروژه‌ای در ذهن دارید یا یک کار تکراری وقت زیادی از شما می‌گیرد؟ درباره‌اش با من صحبت کنید.",
  },
  emailCta: {
    en: "Send me an email",
    fa: "ارسال ایمیل",
  },
  telegramCta: {
    en: "Message on Telegram",
    fa: "پیام در تلگرام",
  },
} as const;
