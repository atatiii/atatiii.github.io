import type { LocalizedText } from "./site";

export type ProjectCategoryKey = "fullstack" | "automation" | "creative";

export type ProjectAccentColor = "#006c7f" | "#151648" | "#18181a" | "#212b36";

export interface ProjectCaseRow {
  readonly label: LocalizedText;
  readonly bullets: readonly LocalizedText[];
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
      fa: "وب\u200cاپلیکیشن فول\u200cاستک",
    },
    accentColor: "#006c7f",
    year: "2026",
    isPrivate: true,
    summary: {
      en: "A Persian RTL web application for managing property units, rental agreements, and outstanding rent in one organized workspace.",
      fa: "نرم\u200cافزار تحت وب فارسی و راست\u200cچین برای مدیریت واحدهای ملکی، قراردادهای اجاره و محاسبه اجاره\u200cهای معوق در یک محیط متمرکز.",
    },
    caseRows: [
      {
        label: { en: "WORKFLOW", fa: "فرایند کار" },
        bullets: [
          {
            en: "Replaces fragmented Excel sheets and paper lease folders with a single local-first ledger for commercial and residential units.",
            fa: "فایل\u200cهای پراکنده اکسل و پوشه\u200cهای کاغذی اجاره\u200cنامه را با یک دفترکل متمرکز و محلی برای واحدهای تجاری و مسکونی جایگزین می\u200cکند.",
          },
          {
            en: "Guides operators through unit onboarding, active lease creation, monthly rent tracking, and end-of-term renewal without overwriting prior history.",
            fa: "کاربر را در ثبت واحد، تنظیم قرارداد فعال، پیگیری اجاره ماهانه و تمدید پایان دوره همراهی می\u200cکند بدون آن\u200cکه سوابق قبلی پاک شود.",
          },
          {
            en: "Flags overdue balances and upcoming expirations immediately on load so landlords spot arrears before they compound.",
            fa: "بدهی\u200cهای معوق و قراردادهای در آستانه انقضا را در همان نمای نخست برجسته می\u200cکند تا پیش از انباشت بررسی شوند.",
          },
        ],
      },
      {
        label: { en: "FEATURES", fa: "امکانات کلیدی" },
        bullets: [
          {
            en: "Dedicated unit registry with tenant profiles, deposit records, and status badges for occupied, vacant, and overdue units.",
            fa: "فهرست کامل واحدها همراه با مشخصات مستأجر، مبلغ ودیعه و وضعیت اشغال، خالی یا دارای معوقه.",
          },
          {
            en: "Guided lease renewal wizard that clones terms, adjusts rent/deposit amounts, and archives the previous contract automatically.",
            fa: "ویزارد مرحله\u200cبه\u200cمرحله تمدید قرارداد که شرایط قبلی را منتقل می\u200cکند، مبالغ جدید را ثبت می\u200cکند و قرارداد پیشین را بایگانی می\u200cنماید.",
          },
          {
            en: "Collapsible lease timeline per unit with instant rent-arrears calculation across partial or missed monthly payments.",
            fa: "تاریخچه باز و بسته\u200cشونده قراردادهای هر واحد با محاسبه خودکار اجاره معوق در پرداخت\u200cهای ناقص یا معوق.",
          },
          {
            en: "Native Persian RTL layout with clean Jalali/numeric formatting and zero external SaaS lock-in.",
            fa: "رابط کاربری بومی فارسی و راست\u200cچین با نمایش دقیق اعداد و بدون وابستگی به سرویس\u200cهای ابری.",
          },
        ],
      },
      {
        label: { en: "ARCHITECTURE", fa: "معماری و فنی" },
        bullets: [
          {
            en: "Relational SQL schema separating buildings, units, tenants, leases, and payment ledger entries with strict foreign-key integrity.",
            fa: "ساختار دیتابیس رابطه\u200cای با تفکیک ساختمان\u200cها، واحدها، مستأجران، قراردادها و ریز پرداخت\u200cها همراه با یکپارچگی ارجاعی دقیق.",
          },
          {
            en: "Python/FastAPI REST endpoints validating overlapping lease dates and negative balances before committing transactions.",
            fa: "اندپوینت\u200cهای REST با پایتون و FastAPI که تداخل تاریخ قراردادها و مقادیر نامعتبر را پیش از ثبت در دیتابیس کنترل می\u200cکنند.",
          },
          {
            en: "Lean server-to-browser UI engineered for instant local startup and predictable offline backups.",
            fa: "رابط کاربری سبک و سریع با اجرای محلی آنی و امکان پشتیبان\u200cگیری ساده و مطمئن از دیتابیس.",
          },
        ],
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
      fa: "داشبوردی با اجرای محلی برای ساخت افزونه\u200cهای ووکامرس، آماده\u200cسازی فایل محصولات و راه\u200cاندازی اولیه فروشگاه.",
    },
    caseRows: [
      {
        label: { en: "WORKFLOW", fa: "فرایند کار" },
        bullets: [
          {
            en: "Eliminates repetitive agency boilerplate by turning store requirements into ready-to-install WooCommerce plugin ZIPs in seconds.",
            fa: "کدنویسی تکراری پروژه\u200cهای فروشگاهی را حذف می\u200cکند و نیازمندی\u200cها را در چند ثانیه به فایل ZIP آماده نصب ووکامرس تبدیل می\u200cکند.",
          },
          {
            en: "Cleans messy supplier Excel/CSV sheets — fixing Persian/Arabic character variants, broken UTF-8, and Rial/Toman mismatches — before import.",
            fa: "فایل\u200cهای اکسل و CSV نامرتب تأمین\u200cکنندگان را پیش از ورود به فروشگاه از نظر حروف فارسی، UTF-8 و تبدیل ریال/تومان یکدست می\u200cکند.",
          },
          {
            en: "Tracks every generated build in a local history log so agency teams can reproduce or patch client plugins reliably.",
            fa: "تاریخچه تمام افزونه\u200cهای تولیدشده را به\u200cصورت محلی نگه می\u200cدارد تا بازتولید یا اصلاح برای هر مشتری سریع و دقیق باشد.",
          },
        ],
      },
      {
        label: { en: "FEATURES", fa: "امکانات کلیدی" },
        bullets: [
          {
            en: "Zero-Composer PHP 8.1+ plugin generator with native WooCommerce HPOS compatibility declared out of the box.",
            fa: "تولیدکننده افزونه\u200cهای PHP 8.1+ بدون وابستگی به Composer و سازگار کامل با معماری HPOS ووکامرس.",
          },
          {
            en: "CSV/Excel delta price & stock sync with hard safety guards that reject zero/negative prices or sudden anomalous drops.",
            fa: "همگام\u200cسازی تفاضلی قیمت و موجودی از اکسل و CSV همراه با محافظ\u200cهایی که قیمت صفر، منفی یا افت ناگهانی را رد می\u200cکنند.",
          },
          {
            en: "Built-in accounting REST bridge and real-time Telegram order notifications for store operators.",
            fa: "پل ارتباطی REST برای نرم\u200cافزارهای حسابداری و ارسال اعلان لحظه\u200cای سفارش\u200cها در تلگرام.",
          },
          {
            en: "Explicit IRR/IRT currency conversion pipeline with Persian Unicode normalization and SKU deduplication.",
            fa: "خط لوله شفاف تبدیل ریال و تومان، یکدست\u200cسازی یونیکد فارسی و حذف شناسه\u200cهای تکراری محصول (SKU).",
          },
        ],
      },
      {
        label: { en: "ARCHITECTURE", fa: "معماری و فنی" },
        bullets: [
          {
            en: "FastAPI backend paired with a zero-build Vanilla JavaScript workspace for instant local execution and tiny resource footprint.",
            fa: "بک\u200cاند FastAPI در کنار رابط کاربری جاوااسکریپت خالص بدون مرحله بیلد برای اجرای محلی سریع و کم\u200cمصرف.",
          },
          {
            en: "Modular Jinja/template-driven PHP emitter generating isolated namespaces, WordPress prefixes, and SettingsPage/Sync modules.",
            fa: "موتور قالب\u200cمحور تولید PHP با فضای نام (Namespace) و پیشوند اختصاصی برای هر افزونه و ماژول\u200cهای جداگانه.",
          },
          {
            en: "Every generated package passes 26/26 automated PHP linting & security checks and runtime verification in WordPress Playground.",
            fa: "هر پکیج تولیدشده پیش از تحویل از ۲۶ از ۲۶ بررسی کدنویسی و امنیتی عبور می\u200cکند و در WordPress Playground آزموده می\u200cشود.",
          },
        ],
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
      fa: "ربات تلگرام غیرهمزمان با aiogram که سایت\u200cهای کاریابی و فریلنسری داخلی و خارجی را به\u200cطور مداوم بررسی می\u200cکند و فرصت\u200cهای مرتبط را به\u200cصورت لحظه\u200cای اطلاع می\u200cدهد.",
    },
    caseRows: [
      {
        label: { en: "WORKFLOW", fa: "فرایند کار" },
        bullets: [
          {
            en: "Solves slow manual tab-checking across 6 freelance boards by aggregating matching leads into a single Telegram chat within seconds of posting.",
            fa: "نیاز به سر زدن دستی به ۶ پلتفرم فریلنسری را حذف می\u200cکند و آگهی\u200cهای مرتبط را چند ثانیه پس از انتشار در یک چت تلگرام می\u200cفرستد.",
          },
          {
            en: "Scores incoming listings against positive/negative keyword rules, budget thresholds, and stack tags before dispatching alerts.",
            fa: "آگهی\u200cهای جدید را با قوانین کلمات کلیدی مثبت و منفی، سقف بودجه و تگ\u200cهای فنی فیلتر می\u200cکند تا فقط فرصت\u200cهای واقعی ارسال شوند.",
          },
          {
            en: "Deduplicates listings across polling cycles so you never receive repeat noise when a project is bumped or edited.",
            fa: "آگهی\u200cها را بین چرخه\u200cهای پایش یکتاسازی می\u200cکند تا در صورت ویرایش یا بروزرسانی پروژه، پیام تکراری دریافت نشود.",
          },
        ],
      },
      {
        label: { en: "FEATURES", fa: "امکانات کلیدی" },
        bullets: [
          {
            en: "Multi-source coverage spanning Ponisha, ParsCoders, Karlancer, RemoteOK, WordPressJobs, and HNFreelance.",
            fa: "پایش هم\u200cزمان پونیشا، پارس\u200cکدرز، کارلنسر، RemoteOK، WordPressJobs و HNFreelance.",
          },
          {
            en: "Formatted Telegram alert cards with direct apply links, budget summary, matched skill tags, and source badge.",
            fa: "کارت\u200cهای اعلان خوانا در تلگرام شامل لینک مستقیم ثبت پیشنهاد، خلاصه بودجه، مهارت\u200cهای منطبق و نام منبع.",
          },
          {
            en: "Configurable polling intervals, quiet-hour controls, and live keyword filter tuning via YAML config.",
            fa: "تنظیم بازه\u200cهای پایش، مدیریت ساعات سکوت و ویرایش سریع فیلترهای کلیدواژه از طریق فایل پیکربندی YAML.",
          },
        ],
      },
      {
        label: { en: "ARCHITECTURE", fa: "معماری و فنی" },
        bullets: [
          {
            en: "Async Python engine built on aiogram v3 and asyncio concurrent scrapers with per-source timeouts and retry backoff.",
            fa: "موتور غیرهمزمان پایتون با aiogram v3 و خزنده\u200cهای هم\u200cروند asyncio همراه با تایم\u200cاوت اختصاصی و تلاش مجدد هوشمند.",
          },
          {
            en: "SQLite persistence layer tracking seen job hashes and delivery logs for crash-safe restarts.",
            fa: "لایه ذخیره\u200cسازی SQLite برای ثبت هش آگهی\u200cهای دیده\u200cشده و گزارش ارسال\u200cها با بازیابی ایمن پس از ری\u200cاستارت.",
          },
          {
            en: "Pluggable adapter interface per job board so adding a new marketplace requires only a single isolated parser module.",
            fa: "معماری آداپتور ماژولار برای هر سایت به\u200cطوری که افزودن پلتفرم جدید تنها با نوشتن یک ماژول پارسر مستقل انجام می\u200cشود.",
          },
        ],
      },
    ],
    tags: ["Python", "aiogram", "asyncio", "Telegram", "Monitoring"],
    screenshot: {
      src: "/assets/screenshots/job-sniper.webp",
      alt: {
        en: "Filtered freelance job alerts delivered through Telegram",
        fa: "اعلان فرصت\u200cهای فریلنسری فیلترشده در تلگرام",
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
      fa: "فرانت\u200cاند تعاملی · آرشیو خلاقانه",
    },
    accentColor: "#212b36",
    year: "2026",
    isPrivate: false,
    liveUrl: "https://bloodborne-showcase.amiralitahmasebiatat.workers.dev",
    summary: {
      en: "A gothic-brutalist interactive fan archive pairing chiaroscuro copperplate elevation plates, an Insight 99 state shift, and accessible character dossier drawers.",
      fa: "آرشیو تعاملی با طراحی گوتیک-بروتالیست شامل صفحات ارتفاعی حکاکی مسی، حالت تغییر وضعیت Insight 99 و کشوهای پرونده شخصیت\u200cها.",
    },
    caseRows: [
      {
        label: { en: "WORKFLOW", fa: "فرایند کار" },
        bullets: [
          {
            en: "Transforms Yharnam lore, weapons, and characters into a museum-grade interactive archival folio with zero generic template bloat.",
            fa: "دنیا، سلاح\u200cها و شخصیت\u200cهای یارنام را به یک آرشیو تعاملی در سطح نمایشگاهی و بدون قالب\u200cهای آماده تبدیل می\u200cکند.",
          },
          {
            en: "Lets visitors explore vertically from +150m Astral Clocktower down to -200m Chalice Labyrinths and jump directly into linked hunter dossiers.",
            fa: "به بازدیدکننده اجازه می\u200cدهد از برج ساعت در ارتفاع +۱۵۰ متر تا هزارتوهای زیرزمینی در -۲۰۰ متر حرکت کند و مستقیم وارد پرونده شکارچیان شود.",
          },
          {
            en: "Rewards curiosity with an interactive Insight (00 / 40 / 99) state toggle that rewrites marginalia, reveals hidden seals, and shifts audio acoustics.",
            fa: "با کلید تعاملی سطح Insight (۰۰ / ۴۰ / ۹۹) یادداشت\u200cهای پنهان، مهرهای مخفی و فضای صوتی صفحه را به\u200cصورت زنده دگرگون می\u200cکند.",
          },
        ],
      },
      {
        label: { en: "FEATURES", fa: "امکانات کلیدی" },
        bullets: [
          {
            en: "Six stacked chiaroscuro copperplate elevation plates with cursor-tracked lantern rim illumination and descending detent SFX.",
            fa: "شش صفحه حکاکی مسی کیاروسکورو با نورپردازی فانوس دنبال\u200cکننده نشانگر ماوس و افکت صوتی مکانیکی.",
          },
          {
            en: "Accessible Hunter & Adversary dossier drawers featuring Esc close, ArrowLeft/ArrowRight wrapping navigation, Tab focus trap, and focus restoration.",
            fa: "کشوهای پرونده دسترس\u200cپذیر با بستن با کلید Esc، پیمایش چپ و راست، تله فوکوس Tab و بازگردانی فوکوس پس از بسته\u200cشدن.",
          },
          {
            en: "Living Caryll Rune Astrolabe with GSAP stroke-dashoffset ink etching and Victorian Workshop SVG trick-weapon blueprints (L1 mode toggle).",
            fa: "اسطرلاب زنده رون\u200cهای کریل با انیمیشن حکاکی جوهر GSAP و نقشه\u200cهای مهندسی SVG سلاح\u200cها با تغییر حالت L1.",
          },
          {
            en: "Opt-in Web Audio soundtrack and procedural SFX that shift into a darker low-pass filter bed at INSIGHT // 99.",
            fa: "موسیقی متن اختیاری و افکت\u200cهای صوتی Web Audio که در حالت INSIGHT // 99 به فیلتر صوتی عمیق\u200cتر تغییر فاز می\u200cدهند.",
          },
        ],
      },
      {
        label: { en: "ARCHITECTURE", fa: "معماری و فنی" },
        bullets: [
          {
            en: "Built on Vite 6, React 19, strict TypeScript, and Tailwind CSS v4 with self-hosted subsetted Cinzel & IBM Plex Mono fonts (zero CDN requests).",
            fa: "ساخته\u200cشده با Vite 6، React 19، TypeScript سخت\u200cگیرانه و Tailwind v4 همراه با فونت\u200cهای میزبانی\u200cشده محلی بدون درخواست خارجی.",
          },
          {
            en: "GSAP ScrollTrigger choreography + IntersectionObserver-paused DPR-capped canvas dust layers, fully disabled under prefers-reduced-motion.",
            fa: "هماهنگی اسکرول با GSAP و لایه\u200cهای ذرات Canvas با توقف خودکار خارج از دید و احترام کامل به prefers-reduced-motion.",
          },
          {
            en: "Deployed to Cloudflare Workers static assets with sub-second loads and 100% WCAG contrast compliance.",
            fa: "مستقر روی Cloudflare Workers با بارگذاری زیر یک ثانیه و تطابق کامل با استانداردهای کنتراست WCAG.",
          },
        ],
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
