import { createContext, useContext, useState, useEffect, useCallback } from "react";

export const LANGS = ["ro", "en", "ru"];

// Only strings live here. Icons, prices, gradients, brand names stay in
// components (id-keyed) so reordering a language can't mispair them.
const DICT = {
  ro: {
    nav: { services: "Servicii", projects: "Proiecte", why: "De ce noi", talk: "Hai să vorbim" },
    hero: {
      badge: "Disponibili pentru proiecte noi",
      title: "Construim prezența ta digitală",
      subtitle:
        "Site-uri, magazine online, aplicații web și automatizări AI livrate la cheie. Design unic, rezultat real pentru businessul tău.",
      ctaPrimary: "Începe un proiect",
      ctaSecondary: "Vezi proiecte",
    },
    stats: {
      heading: "Cifre care vorbesc",
      items: {
        delivery: { value: "5 zile", label: "livrare medie" },
        reply: { value: "24h", label: "timp de răspuns" },
        support: { value: "30 zile", label: "suport inclus" },
      },
    },
    servicii: {
      eyebrow: "Servicii",
      heading: "Tot ce are nevoie businessul tău digital, sub un singur acoperiș",
      popular: "Popular",
      from: "de la",
      onRequest: "La cerere",
      note: "Prețuri de lansare — luăm 5 proiecte noi pe lună.",
      items: {
        site: { title: "Site de prezentare", desc: "Design unic, mobil optimizat, domeniu conectat, live în 5 zile." },
        shop: { title: "Magazin online", desc: "Catalog, comenzi, plăți — totul livrat și configurat." },
        app: { title: "Aplicație web", desc: "Dashboard, rezervări, platformă custom — rezolvăm problema, tu faci businessul." },
        ai: { title: "Automatizări AI", desc: "Procese repetitive automatizate cu AI — răspunsuri, fluxuri, integrări care lucrează 24/7." },
        bots: { title: "Boți Telegram & Chatboți", desc: "Boți care preiau comenzi, programări și suport — pe Telegram, site sau WhatsApp." },
        uiux: { title: "UI/UX Design", desc: "Interfețe curate, intuitive și memorabile. Prototip Figma înainte de orice linie de cod." },
      },
    },
    process: {
      eyebrow: "Cum lucrăm",
      heading: "De la idee la lansare în 4 pași",
      steps: {
        brief: { title: "Brief", desc: "Discutăm ideea, obiectivele și bugetul. Preț fix, fără surprize." },
        design: { title: "Design", desc: "Prototip Figma aprobat de tine înainte de orice cod." },
        build: { title: "Build", desc: "Construim rapid, cu performanță și design de nivel european." },
        launch: { title: "Lansare", desc: "Punem totul live, conectăm domeniul și rămânem alături 30 zile." },
      },
    },
    deceNoi: {
      eyebrow: "De ce noi",
      heading: "Lucrăm ca un partener, nu ca un furnizor",
      items: {
        speed: { title: "Livrare în 5 zile", desc: "Proiectele simple gata în 3–5 zile lucrătoare." },
        price: { title: "Prețuri corecte", desc: "Preț fix discutat înainte. Fără surprize la factură." },
        support: { title: "Suport continuu", desc: "Nu dispărem după lansare. 30 zile suport inclus." },
        tech: { title: "Tech modern", desc: "Performanță, viteză și design de nivel european." },
      },
    },
    proiecte: {
      eyebrow: "Proiecte",
      heading: "Rezultate pentru afaceri reale",
      contact: "Contactează-ne →",
      preview: "Preview",
      items: {
        barber: { tag: "Salon · Rezervări", desc: "Site cu programări online și galerie — clienții rezervă în câteva secunde." },
        bistro: { tag: "HoReCa · E-commerce", desc: "Meniu digital și comenzi online livrate la cheie, gata de scalare." },
        dental: { tag: "Medical · Rezervări", desc: "Platformă de programări pentru pacienți cu confirmare automată." },
        flowdesk: { tag: "AI · Automatizări", desc: "Bot Telegram care califică lead-uri și le trimite direct în CRM, 24/7." },
      },
    },
    cta: {
      heading: "Ai o idee? Hai să o construim.",
      text: "Spune-ne despre proiectul tău și primești o ofertă clară în 24h.",
      button: "Începe acum",
    },
    contact: {
      heading: "Hai să construim ceva împreună",
      text: "Suntem la un mesaj distanță. Spune-ne despre proiectul tău și îți trimitem o ofertă în 24h.",
    },
    footer: { rights: "© 2025 Arken Studio · Chișinău, Moldova" },
  },

  en: {
    nav: { services: "Services", projects: "Projects", why: "Why us", talk: "Let's talk" },
    hero: {
      badge: "Available for new projects",
      title: "We build your digital presence",
      subtitle:
        "Websites, online stores, web apps and AI automations delivered turnkey. Unique design, real results for your business.",
      ctaPrimary: "Start a project",
      ctaSecondary: "See projects",
    },
    stats: {
      heading: "Numbers that speak",
      items: {
        delivery: { value: "5 days", label: "avg. delivery" },
        reply: { value: "24h", label: "response time" },
        support: { value: "30 days", label: "support included" },
      },
    },
    servicii: {
      eyebrow: "Services",
      heading: "Everything your digital business needs, under one roof",
      popular: "Popular",
      from: "from",
      onRequest: "On request",
      note: "Launch pricing — we take 5 new projects per month.",
      items: {
        site: { title: "Landing site", desc: "Unique design, mobile optimized, domain connected, live in 5 days." },
        shop: { title: "Online store", desc: "Catalog, orders, payments — all delivered and configured." },
        app: { title: "Web app", desc: "Dashboards, bookings, custom platforms — we solve the problem, you run the business." },
        ai: { title: "AI automations", desc: "Repetitive work automated with AI — replies, flows, integrations working 24/7." },
        bots: { title: "Telegram & chatbots", desc: "Bots that take orders, bookings and support — on Telegram, site or WhatsApp." },
        uiux: { title: "UI/UX design", desc: "Clean, intuitive, memorable interfaces. A Figma prototype before a single line of code." },
      },
    },
    process: {
      eyebrow: "How we work",
      heading: "From idea to launch in 4 steps",
      steps: {
        brief: { title: "Brief", desc: "We discuss the idea, goals and budget. Fixed price, no surprises." },
        design: { title: "Design", desc: "A Figma prototype you approve before any code." },
        build: { title: "Build", desc: "We build fast, with performance and European-grade design." },
        launch: { title: "Launch", desc: "We ship it live, connect the domain and stay with you for 30 days." },
      },
    },
    deceNoi: {
      eyebrow: "Why us",
      heading: "We work as a partner, not a vendor",
      items: {
        speed: { title: "5-day delivery", desc: "Simple projects ready in 3–5 working days." },
        price: { title: "Fair pricing", desc: "Fixed price agreed up front. No surprises on the invoice." },
        support: { title: "Ongoing support", desc: "We don't vanish after launch. 30 days support included." },
        tech: { title: "Modern tech", desc: "Performance, speed and European-grade design." },
      },
    },
    proiecte: {
      eyebrow: "Projects",
      heading: "Results for real businesses",
      contact: "Get in touch →",
      preview: "Preview",
      items: {
        barber: { tag: "Salon · Booking", desc: "Site with online booking and gallery — clients book in seconds." },
        bistro: { tag: "HoReCa · E-commerce", desc: "Digital menu and online orders delivered turnkey, ready to scale." },
        dental: { tag: "Medical · Booking", desc: "Patient booking platform with automatic confirmation." },
        flowdesk: { tag: "AI · Automation", desc: "Telegram bot that qualifies leads and sends them straight to the CRM, 24/7." },
      },
    },
    cta: {
      heading: "Got an idea? Let's build it.",
      text: "Tell us about your project and get a clear quote within 24h.",
      button: "Start now",
    },
    contact: {
      heading: "Let's build something together",
      text: "We're one message away. Tell us about your project and we'll send a quote within 24h.",
    },
    footer: { rights: "© 2025 Arken Studio · Chișinău, Moldova" },
  },

  ru: {
    nav: { services: "Услуги", projects: "Проекты", why: "Почему мы", talk: "Обсудить" },
    hero: {
      badge: "Открыты для новых проектов",
      title: "Создаём ваше цифровое присутствие",
      subtitle:
        "Сайты, интернет-магазины, веб-приложения и AI-автоматизации под ключ. Уникальный дизайн и реальный результат для вашего бизнеса.",
      ctaPrimary: "Начать проект",
      ctaSecondary: "Смотреть проекты",
    },
    stats: {
      heading: "Цифры, которые говорят",
      items: {
        delivery: { value: "5 дней", label: "средний срок" },
        reply: { value: "24h", label: "время ответа" },
        support: { value: "30 дней", label: "поддержка включена" },
      },
    },
    servicii: {
      eyebrow: "Услуги",
      heading: "Всё, что нужно вашему цифровому бизнесу, в одном месте",
      popular: "Популярно",
      from: "от",
      onRequest: "По запросу",
      note: "Цены на запуске — берём 5 новых проектов в месяц.",
      items: {
        site: { title: "Сайт-визитка", desc: "Уникальный дизайн, адаптив, подключённый домен, запуск за 5 дней." },
        shop: { title: "Интернет-магазин", desc: "Каталог, заказы, оплата — всё настроено и сдано под ключ." },
        app: { title: "Веб-приложение", desc: "Дашборды, бронирования, кастомные платформы — мы решаем задачу, вы ведёте бизнес." },
        ai: { title: "AI-автоматизации", desc: "Рутина на автомате с AI — ответы, сценарии, интеграции, работающие 24/7." },
        bots: { title: "Telegram-боты и чат-боты", desc: "Боты для заказов, записи и поддержки — в Telegram, на сайте или в WhatsApp." },
        uiux: { title: "UI/UX-дизайн", desc: "Чистые, понятные и запоминающиеся интерфейсы. Прототип в Figma до первой строки кода." },
      },
    },
    process: {
      eyebrow: "Как мы работаем",
      heading: "От идеи до запуска за 4 шага",
      steps: {
        brief: { title: "Бриф", desc: "Обсуждаем идею, цели и бюджет. Фиксированная цена, без сюрпризов." },
        design: { title: "Дизайн", desc: "Прототип в Figma, который вы утверждаете до кода." },
        build: { title: "Разработка", desc: "Делаем быстро, с производительностью и дизайном европейского уровня." },
        launch: { title: "Запуск", desc: "Выводим в онлайн, подключаем домен и остаёмся рядом 30 дней." },
      },
    },
    deceNoi: {
      eyebrow: "Почему мы",
      heading: "Работаем как партнёр, а не как подрядчик",
      items: {
        speed: { title: "Запуск за 5 дней", desc: "Простые проекты готовы за 3–5 рабочих дней." },
        price: { title: "Честные цены", desc: "Фиксированная цена заранее. Никаких сюрпризов в счёте." },
        support: { title: "Постоянная поддержка", desc: "Не исчезаем после запуска. 30 дней поддержки включено." },
        tech: { title: "Современный стек", desc: "Производительность, скорость и дизайн европейского уровня." },
      },
    },
    proiecte: {
      eyebrow: "Проекты",
      heading: "Результат для реального бизнеса",
      contact: "Связаться →",
      preview: "Превью",
      items: {
        barber: { tag: "Салон · Запись", desc: "Сайт с онлайн-записью и галереей — клиенты записываются за секунды." },
        bistro: { tag: "HoReCa · E-commerce", desc: "Цифровое меню и онлайн-заказы под ключ, готово к росту." },
        dental: { tag: "Медицина · Запись", desc: "Платформа записи пациентов с автоматическим подтверждением." },
        flowdesk: { tag: "AI · Автоматизация", desc: "Telegram-бот, который квалифицирует лиды и отправляет их прямо в CRM, 24/7." },
      },
    },
    cta: {
      heading: "Есть идея? Давайте реализуем.",
      text: "Расскажите о проекте и получите чёткое предложение за 24 часа.",
      button: "Начать сейчас",
    },
    contact: {
      heading: "Давайте создадим что-то вместе",
      text: "Мы на расстоянии одного сообщения. Расскажите о проекте — пришлём предложение за 24 часа.",
    },
    footer: { rights: "© 2025 Arken Studio · Кишинёв, Молдова" },
  },
};

const I18nContext = createContext({ lang: "ro", setLang: () => {}, t: DICT.ro });

function readInitial() {
  try {
    const saved = localStorage.getItem("ark-lang");
    if (saved && LANGS.includes(saved)) return saved;
  } catch (e) {
    /* ignore */
  }
  return "ro";
}

// Deep-merge a language tree over RO so any missing key falls back to RO.
function withFallback(lang) {
  const base = DICT.ro;
  const over = DICT[lang] || {};
  const merge = (b, o) => {
    if (typeof b !== "object" || b === null) return o === undefined ? b : o;
    const out = Array.isArray(b) ? [...b] : { ...b };
    for (const k of Object.keys(b)) {
      out[k] = o && k in o ? merge(b[k], o[k]) : b[k];
    }
    return out;
  };
  return merge(base, over);
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(readInitial);
  const t = withFallback(lang);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    try {
      localStorage.setItem("ark-lang", lang);
    } catch (e) {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l) => {
    if (LANGS.includes(l)) setLangState(l);
  }, []);

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
