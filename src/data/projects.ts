import type { LocalizedText } from "./site";

export type ProjectCategoryKey = "fullstack" | "automation" | "creative";

export type ProjectAccentColor = "#006c7f" | "#151648" | "#18181a" | "#212b36";

export interface ProjectCaseRow {
  readonly label: LocalizedText;
  readonly body: LocalizedText;
}

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: LocalizedText;
  readonly width: number;
  readonly height: number;
  /** Use a lighter hover scrim on already-dark screenshots so top/center details stay legible. */
  readonly lightScrim?: boolean;
  /** Trim a few pixels off the far-right edge (e.g. browser scrollbar sliver) without re-encoding. */
  readonly trimRight?: boolean;
}

export interface PortfolioProject {
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly categoryKey: ProjectCategoryKey;
  readonly categoryLabel: LocalizedText;
  readonly accentColor: ProjectAccentColor;
  readonly year: string;
  readonly isPrivate: boolean;
  readonly privateBadge?: LocalizedText;
  readonly repoUrl?: string;
  readonly liveUrl?: string;
  readonly summary: LocalizedText;
  readonly caseRows: readonly ProjectCaseRow[];
  readonly tags: readonly string[];
  readonly screenshot?: ProjectScreenshot;
}

export const PROJECTS: readonly PortfolioProject[] = [
  {
    slug: "property-manager",
    index: "01",
    title: "PropertyManager_App",
    categoryKey: "fullstack",
    categoryLabel: {
      en: "FULL-STACK WEB APPLICATION",
      fa: "وب‌اپلیکیشن فول‌استک",
    },
    accentColor: "#006c7f",
    year: "2026",
    isPrivate: true,
    summary: {
      en: "A Persian RTL web application for managing property units, rental agreements, and outstanding rent in one organized workspace.",
      fa: "نرم‌افزار تحت وب فارسی و راست‌چین برای مدیریت واحدهای ملکی، قراردادهای اجاره و محاسبه اجاره‌های معوق در یک محیط متمرکز.",
    },
    caseRows: [
      {
        label: { en: "Workflow", fa: "فرایند اصلی" },
        body: {
          en: "Manage a unit from lease creation through guided renewal while keeping previous lease records accessible.",
          fa: "کاربر می‌تواند برای هر واحد قرارداد ثبت کند، مراحل تمدید را انجام دهد و به سوابق قراردادهای قبلی دسترسی داشته باشد.",
        },
      },
      {
        label: { en: "Features", fa: "امکانات اصلی" },
        body: {
          en: "Property unit management, lease creation modals, guided renewal wizards, collapsible lease history, and rent arrears calculation.",
          fa: "مدیریت واحدهای ملکی، فرم پنجره‌ای ثبت قرارداد، تمدید مرحله‌به‌مرحله قرارداد، سوابق باز و بسته‌شونده قراردادها و محاسبه اجاره معوق.",
        },
      },
    ],
    tags: ["Full-Stack", "Persian RTL", "Lease Management", "SQL"],
    screenshot: {
      src: "/assets/screenshots/property-manager.webp",
      alt: {
        en: "PropertyManager_App — Persian RTL property and lease management dashboard",
        fa: "داشبورد فارسی مدیریت املاک و قراردادهای اجاره PropertyManager_App",
      },
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: "wooforge",
    index: "02",
    title: "WooForge",
    categoryKey: "automation",
    categoryLabel: {
      en: "STORE AUTOMATION",
      fa: "اتوماسیون فروشگاه",
    },
    accentColor: "#151648",
    year: "2026",
    isPrivate: true,
    privateBadge: {
      en: "Internal Agency Toolkit · Private Source",
      fa: "ابزار داخلی آژانس · سورس خصوصی",
    },
    summary: {
      en: "A local automation dashboard for generating WooCommerce plugins, preparing product catalogs, and bootstrapping store setups.",
      fa: "داشبوردی با اجرای محلی برای ساخت افزونه‌های ووکامرس، آماده‌سازی فایل محصولات و راه‌اندازی اولیه فروشگاه.",
    },
    caseRows: [
      {
        label: { en: "Architecture", fa: "معماری" },
        body: {
          en: "A FastAPI backend and a Vanilla JavaScript interface bring modular HPOS-compatible plugin generation and catalog processing into one local toolkit.",
          fa: "بک‌اند FastAPI و رابط کاربری مبتنی بر جاوااسکریپت خالص، ابزارهای ساخت افزونه سازگار با HPOS و پردازش محصولات را در یک پنل محلی جمع می‌کنند.",
        },
      },
      {
        label: { en: "Capabilities", fa: "قابلیت‌ها" },
        body: {
          en: "Zero-Composer PHP 8.1+ HPOS plugins, CSV/Excel delta price and stock sync, stock/price guards, accounting REST bridge, Telegram order alerts, and Persian Excel normalization with explicit IRR/IRT conversion and UTF-8/Unicode normalization.",
          fa: "تولید افزونه‌های ماژولار سازگار با HPOS با PHP 8.1+ و بدون وابستگی به Composer، همگام‌سازی تغییرات قیمت و موجودی از CSV و اکسل، کنترل‌های محافظتی قیمت و موجودی، رابط REST سیستم حسابداری، اعلان سفارش در تلگرام و یکدست‌سازی اکسل فارسی با تبدیل مشخص ریال و تومان و یکدست‌سازی UTF-8 و یونیکد.",
        },
      },
      {
        label: { en: "Hardening & Verification", fa: "سخت‌سازی و اعتبارسنجی" },
        body: {
          en: "Stock and price guards reject invalid values before sync, and every generated plugin is checked against 26/26 linting checks and verified in WordPress Playground.",
          fa: "کنترل‌های محافظتی قیمت و موجودی پیش از همگام‌سازی از ثبت مقادیر نامعتبر جلوگیری می‌کنند و هر افزونه تولیدشده با ۲۶ از ۲۶ بررسی کدنویسی و آزمون در WordPress Playground تأیید می‌شود.",
        },
      },
    ],
    tags: ["FastAPI", "Vanilla JS", "WooCommerce", "HPOS", "REST API"],
    screenshot: {
      src: "/assets/screenshots/wooforge.webp",
      alt: {
        en: "WooForge — local WooCommerce automation dashboard",
        fa: "داشبورد محلی اتوماسیون ووکامرس WooForge",
      },
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: "freelance-sniper",
    index: "03",
    title: "FreelanceSniper",
    categoryKey: "automation",
    categoryLabel: {
      en: "PYTHON AUTOMATION · TELEGRAM BOT",
      fa: "اتوماسیون پایتون · ربات تلگرام",
    },
    accentColor: "#18181a",
    year: "2026",
    isPrivate: false,
    repoUrl: "https://github.com/atatiii",
    summary: {
      en: "An asynchronous aiogram Telegram bot that monitors Iranian and international job boards and sends filtered, real-time alerts into one inbox.",
      fa: "ربات تلگرام غیرهمزمان با aiogram که سایت‌های کاریابی و فریلنسری داخلی و خارجی را به‌طور مداوم بررسی می‌کند و فرصت‌های مرتبط را به‌صورت لحظه‌ای اطلاع می‌دهد.",
    },
    caseRows: [
      {
        label: { en: "Workflow", fa: "نحوه عملکرد" },
        body: {
          en: "Continuously polls multiple sources with asyncio, filters incoming listings, and delivers matching opportunities through Telegram.",
          fa: "آگهی‌های منتشرشده را به‌صورت غیرهمزمان از چند منبع دریافت می‌کند، موارد مرتبط را بر اساس فیلترها جدا می‌کند و از طریق تلگرام می‌فرستد.",
        },
      },
      {
        label: { en: "Platforms", fa: "منابع پایش" },
        body: {
          en: "Ponisha, ParsCoders, Karlancer, RemoteOK, WordPressJobs, and HNFreelance.",
          fa: "پونیشا، پارس‌کدرز، کارلنسر، RemoteOK، WordPressJobs و HNFreelance.",
        },
      },
    ],
    tags: ["Python", "aiogram", "asyncio", "Telegram", "Monitoring"],
    screenshot: {
      src: "/assets/screenshots/job-sniper.webp",
      alt: {
        en: "Filtered freelance job alerts delivered through Telegram",
        fa: "اعلان فرصت‌های فریلنسری فیلترشده در تلگرام",
      },
      width: 1600,
      height: 1000,
    },
  },
  {
    slug: "bloodborne-showcase",
    index: "04",
    title: "Bloodborne Archival Showcase",
    categoryKey: "creative",
    categoryLabel: {
      en: "INTERACTIVE FRONTEND · CREATIVE ARCHIVE",
      fa: "فرانت‌اند تعاملی · آرشیو خلاقانه",
    },
    accentColor: "#212b36",
    year: "2026",
    isPrivate: false,
    liveUrl: "https://bloodborne-showcase.amiralitahmasebiatat.workers.dev",
    summary: {
      en: "A gothic-brutalist interactive fan archive pairing chiaroscuro copperplate elevation plates, an Insight 99 state shift, and accessible character dossier drawers.",
      fa: "آرشیو تعاملی با طراحی گوتیک-بروتالیست شامل صفحات ارتفاعی حکاکی مسی، حالت تغییر وضعیت Insight 99 و کشوهای پرونده شخصیت‌ها.",
    },
    caseRows: [
      {
        label: { en: "Hybrid Copperplate Elevation Plates", fa: "صفحات ارتفاعی حکاکی مسی" },
        body: {
          en: "Vertical Yharnam telemetry survey spanning +150m to -200m across 6 stacked chiaroscuro copperplate engravings with lantern-focus illumination and linked dossier jumps.",
          fa: "نقشه عمودی ارتفاعات یارنام از +۱۵۰ تا -۲۰۰ متر روی ۶ صفحه حکاکی مسی کیاروسکورو با نورپردازی فانوس و پیوند مستقیم به پرونده شخصیت‌ها.",
        },
      },
      {
        label: { en: "Insight 99 Mode & Dossier Drawers", fa: "حالت Insight 99 و کشوهای پرونده" },
        body: {
          en: "Persistent 00/40/99 Insight toggle unlocking occult marginalia, crimson subterranean strata, and hidden seals alongside focus-trapped character dossier drawers with keyboard navigation.",
          fa: "کلید ماندگار سطح Insight (۰۰/۴۰/۹۹) با آزادسازی یادداشت‌های پنهان، لایه‌های زیرزمینی سرخ و مُهرهای مخفی در کنار کشوهای پرونده دسترس‌پذیر با ناوبری صفحه‌کلید.",
        },
      },
    ],
    tags: ["React", "TypeScript", "Tailwind v4", "GSAP", "Web Audio"],
    screenshot: {
      src: "/assets/screenshots/bloodborne-showcase.jpg",
      alt: {
        en: "Bloodborne Archival Showcase — THE HUNT gothic-brutalist archive in INSIGHT // 99 mode",
        fa: "نمایشگاه آرشیوی Bloodborne — صفحه اصلی THE HUNT در حالت INSIGHT // 99",
      },
      width: 1919,
      height: 920,
      lightScrim: true,
      trimRight: true,
    },
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
