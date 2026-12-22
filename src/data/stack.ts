import type { LocalizedText } from "./site";

export interface ServiceItem {
  readonly index: string;
  readonly id: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly tags: readonly string[];
}

export interface TechStackItem {
  readonly symbol: string;
  readonly name: string;
  readonly featured?: boolean;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    index: "01",
    id: "telegram-bots",
    title: {
      en: "Telegram Bots & Automation",
      fa: "ربات تلگرام و اتوماسیون",
    },
    description: {
      en: "Async aiogram bots with admin panels, database integration, API connections, web scraping, and filtered real-time alerts. Delivered on a reusable aiogram v3 production starter with force-join and throttling middlewares, admin broadcasts, SQLite WAL backups with integrity checks, and systemd deployment.",
      fa: "ساخت ربات‌های غیرهمزمان با aiogram، پنل مدیریت، اتصال به دیتابیس و API، استخراج داده از وب و ارسال اعلان‌های فیلترشده و لحظه‌ای. ربات‌ها روی یک قالب تولیدی و آماده aiogram v3 با عضویت اجباری کانال، ارسال گروهی مدیریت‌شده، پشتیبان‌گیری WAL از SQLite و استقرار با systemd تحویل داده می‌شوند.",
    },
    tags: ["Python", "aiogram"],
  },
  {
    index: "02",
    id: "woocommerce",
    title: {
      en: "WooCommerce Automation",
      fa: "اتوماسیون ووکامرس",
    },
    description: {
      en: "HPOS-compatible custom plugins, Excel/CSV catalog cleanup, Rial/Toman price and stock synchronization, and Telegram order notifications.",
      fa: "توسعه افزونه‌های اختصاصی سازگار با HPOS، اصلاح و یکدست‌سازی فایل اکسل و CSV محصولات، به‌روزرسانی قیمت و موجودی با لحاظ ریال و تومان و اعلان سفارش در تلگرام.",
    },
    tags: ["WooCommerce", "HPOS"],
  },
  {
    index: "03",
    id: "web-apps",
    title: {
      en: "Web Apps & Internal Tools",
      fa: "وب‌اپلیکیشن و ابزارهای داخلی",
    },
    description: {
      en: "FastAPI backends, SQL Server and SQLite databases, and Persian RTL internal dashboards built around your team's daily workflows.",
      fa: "توسعه بک‌اند با Python و FastAPI، طراحی دیتابیس با SQL Server و SQLite و ساخت داشبوردهای مدیریتی و رابط‌های کاربری فارسی و راست‌چین برای کارهای روزمره تیم.",
    },
    tags: ["FastAPI", "Persian RTL"],
  },
];

export const TECH_STACK: readonly TechStackItem[] = [
  { symbol: "Py", name: "Python", featured: true },
  { symbol: "API", name: "FastAPI" },
  { symbol: "TG", name: "aiogram" },
  { symbol: ">>", name: "asyncio" },
  { symbol: "WC", name: "WooCommerce" },
  { symbol: "HP", name: "HPOS" },
  { symbol: "{ }", name: "REST API" },
  { symbol: "SQL", name: "SQL Server" },
  { symbol: "DB", name: "SQLite" },
  { symbol: "CSV", name: "Excel / CSV" },
  { symbol: "JS", name: "JavaScript" },
  { symbol: "</>", name: "HTML / CSS" },
  { symbol: "Git", name: "Git" },
];
