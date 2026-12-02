import type { Content } from "@/lib/content-types";

/**
 * MY TOUCH — copy (Ukrainian only; texts sit in the primary `ru` slot).
 * Facts only from Instagram @my_touch_stoore: bio (Trade-in, «Бажане частинами», Touch сервіс, 6 років довіри, Direct,
 * +380978465339, щодня 9:00–19:00), promo post «Смартфони та аксесуари у Бершаді · Оригінальність · Гарантія · Сервіс ·
 * Доставка», captions (нові та вживані iPhone з гарантією 1 рік, привеземо під замовлення, Proove, подарункові сертифікати,
 * поклейка плівки на екрани до 17″, «оцінимо твій 📱 та допоможемо підібрати новий»).
 */
const U = (ru: string) => ({ ru });

export const C: Content = {
  meta: {
    title: U("MY Touch — iPhone, Apple Watch, iPad та аксесуари, Бершадь"),
    description: U("MY Touch — нові та вживані iPhone з гарантією, iPad, Apple Watch, чохли, ремінці й гаджети Proove. Trade-in, частинами, Touch сервіс. Бершадь, щодня 9:00–19:00."),
    og: U("MY Touch — 6 років довіри"),
  },
  h1: U("MY Touch — смартфони Apple та аксесуари у Бершаді"),
  notes: [U("Старе — у Trade-in, бажане — частинами"), U("Гарантія на iPhone — 1 рік"), U("Щодня 9:00–19:00 · 6 років довіри")],
  nav: [
    { href: "/catalog?c=iphone", label: U("iPhone") },
    { href: "/catalog?c=apple", label: U("iPad та Watch") },
    { href: "/catalog?c=cases", label: U("Чохли") },
  ],
  searchHint: U("iPhone 16, чохол, ремінець…"),
  hero: [
    { frames: ["DfRSzOlsVFC_f7", "DgPLdFgM2to_0", "DeHcO8AMZcV_0"], kicker: U("Вже у MY Touch"), title: U("iPhone 18 Pro"), href: "/product/iphone-18-pro", cta: U("Обрати колір") },
    { frames: ["Dd9PYu5DA0p_0", "DdawojtjCBS_1", "Dcx0TFbDM4w_1"], kicker: U("Чохол — частина образу"), title: U("Чохли та ремінці"), href: "/catalog?c=cases", cta: U("Дивитися") },
    { frames: ["Dgc2UxiiMLF_0", "DfcJyK0seBj_f3", "DgK4SkUDOb1_0"], kicker: U("Подарунки"), title: U("Гаджети, iPad, Apple Watch"), href: "/catalog?c=gadgets", cta: U("Обрати подарунок") },
  ],
  home: {
    fresh: { eyebrow: U("Оновлення наявності"), title: U("Новинки"), link: U("Усі новинки") },
    cats: { eyebrow: U("Каталог"), title: U("Обрати категорію") },
    edit: {
      imgs: ["DfXWcaOIGsx_f3", "DeUBTdFM6-N_f8"],
      alt: U("Вживані iPhone 16 Pro Max у кольорі Desert Titanium"),
      eyebrow: U("Вживані з гарантією"),
      title: U("iPhone, які ми перевірили"),
      lead: U("Ідеальний стан, рідний акумулятор, гарантія 1 рік і захисне скло у подарунок. Старий телефон — у Trade-in: залишай + у коментарях або пиши в Direct, оцінимо твій iPhone і допоможемо підібрати новий."),
      href: "/catalog?c=iphone",
      cta: U("Усі iPhone"),
    },
    rail2: { cat: "cases", label: U("Чохли та ремінці") },
    statement: {
      eyebrow: U("6 років довіри"),
      title: U("Бажане — частинами, зламане — у Touch сервіс, старе — у Trade-in"),
      sub: U("Немає потрібної моделі в наявності? Швидко привеземо під замовлення."),
      row: [U("Оригінальність"), U("Гарантія"), U("Сервіс"), U("Доставка")],
    },
    reels: {
      title: U("Розпаковки в MY Touch"),
      items: [
        { src: "/video/DfRSzOlsVFC.mp4", poster: "DfRSzOlsVFC_f7", slug: "iphone-18-pro", name: U("iPhone 18 Pro Max Glacier") },
        { src: "/video/DfcJyK0seBj.mp4", poster: "DfcJyK0seBj_f3", slug: "apple-watch-s11-jet-black", name: U("Apple Watch Series 11") },
        { src: "/video/DfXWcaOIGsx.mp4", poster: "DfXWcaOIGsx_f3", slug: "iphone-16-pro-max-desert", name: U("16 Pro Max Desert") },
        { src: "/video/Dc0uzFbMVns.mp4", poster: "Dc0uzFbMVns_f4", slug: "chohol-hvylya", name: U("Чохли Proove Gleam") },
      ],
    },
    shop: {
      img: "DdBxfxWMCqs_f1",
      alt: U("Магазин MY Touch у Бершаді"),
      eyebrow: U("Магазин у Бершаді"),
      title: U("Приходьте подивитися наживо"),
      facts: [
        { dt: U("Місто"), dd: U("Бершадь") },
        { dt: U("Графік"), dd: U("Щодня 9:00–19:00") },
        { dt: U("Сервіс"), dd: U("Trade-in · частинами · Touch сервіс · поклейка плівки на екрани до 17″") },
      ],
      link: { href: "/info/how-to-order", label: U("Як замовити") },
    },
  },
  footer: {
    ctaEyebrow: U("Консультація"),
    ctaTitle: U("Допоможемо обрати iPhone"),
    ctaText: U("Напишіть у Direct або зателефонуйте — розповімо про стан, акумулятор і гарантію, оцінимо ваш телефон у Trade-in."),
    tag: U("Бершадь · щодня 9:00–19:00"),
    sign: "6 років довіри",
    copy: "MY Touch · Бершадь",
  },
  catalogEyebrow: "MY Touch",
  pdp: {
    perks: [U("Оригінальність і гарантія"), U("Trade-in та покупка частинами"), U("Доставка")],
    delivery: U("Доставляємо по Україні — службу й вартість узгодимо в Direct. Можна забрати в магазині в Бершаді, щодня 9:00–19:00."),
    fitTitle: U("Гарантія і сервіс"),
    fit: U("На iPhone — гарантія 1 рік. Зламане — у Touch сервіс, старе — у Trade-in. Немає потрібної моделі — привеземо під замовлення."),
    video: U("Дивитися в Instagram"),
    noSizes: U("Наявність підкажемо в Direct."),
  },
  bag: {
    emptyText: U("Почніть з iPhone або чохлів."),
    emptyLinks: [
      { href: "/catalog?c=iphone", label: U("iPhone") },
      { href: "/catalog?c=cases", label: U("Чохли та ремінці") },
    ],
    note: U("Перед оплатою підтвердимо наявність, стан і гарантію."),
  },
  checkout: {
    namePh: U("Олена"),
    cityPh: U("Бершадь"),
    phonePrefix: "+380 ",
    shipNote: U("По всій Україні — службу й вартість узгодимо при підтвердженні."),
    pickupNote: U("Заберіть у магазині MY Touch у Бершаді, щодня 9:00–19:00."),
    commentHint: U("Колір, пам'ять, Trade-in, частинами — необов'язково"),
    commentPh: U("Хочу здати свій iPhone 13 у Trade-in…"),
    payNote: U("Онлайн-оплати на сайті немає: підтвердимо наявність і узгодимо оплату — повну, частинами або з Trade-in."),
    direct: U("Надішліть замовлення нам у Direct — текст уже скопійовано, просто вставте його в чат. Або зателефонуйте: +380 97 846 53 39."),
    steps: [U("Підтвердимо наявність і стан"), U("Узгодимо оплату: повну, частинами або Trade-in"), U("Відправимо або чекаємо в магазині")],
  },
  delivery: [
    { id: "np", label: U("Доставка по Україні"), hint: U("Відділення або адреса"), place: U("Відділення № 1") },
    { id: "pickup", label: U("Забрати в магазині, Бершадь"), hint: U(""), place: U(""), pickup: true },
  ],
  contacts: [
    { id: "phone", label: U("Дзвінок") },
    { id: "instagram", label: U("Instagram") },
    { id: "telegram", label: U("Telegram") },
    { id: "viber", label: U("Viber") },
  ],
  empty: U("Спробуйте інший запит. Шукаєте конкретну модель — напишіть у Direct, привеземо під замовлення."),
  about: {
    hero: "DdBxfxWMCqs_f1",
    sub: U("Смартфони та аксесуари · Бершадь"),
    eyebrow: "MY Touch",
    title: U("6 років довіри"),
    text: U("MY Touch — магазин техніки Apple та аксесуарів у Бершаді. Нові та вживані iPhone з гарантією, iPad, Apple Watch, AirPods, чохли, ремінці, кабелі й гаджети Proove. Бажане — частинами, зламане — у Touch сервіс, старе — у Trade-in. Якщо потрібної моделі немає в наявності, швидко привеземо під замовлення. А ще клеїмо захисну плівку на будь-які екрани до 17″ і даруємо подарункові сертифікати."),
    facts: [
      { h: U("Гарантія"), p: U("На iPhone — 1 рік.") },
      { h: U("Trade-in"), p: U("Оцінимо ваш телефон і допоможемо обрати новий.") },
      { h: U("Частинами"), p: U("Бажане можна взяти частинами.") },
      { h: U("Touch сервіс"), p: U("Ремонт і поклейка плівки на екрани до 17″.") },
    ],
    mosaic: ["DfXXHgyIxJB_f0", "Dd9OFthDC3__1", "DgHiBQTMffV_0", "DfcJyK0seBj_f3", "DeUBTdFM6-N_f8", "DgK4SkUDOb1_0"],
    description: U("MY Touch — iPhone, iPad, Apple Watch та аксесуари в Бершаді. Гарантія, Trade-in, частинами, Touch сервіс. Щодня 9:00–19:00."),
  },
  info: {
    "how-to-order": {
      title: U("Як замовити"),
      lead: U("Замовляйте онлайн або приходьте в магазин у Бершаді."),
      blocks: [
        { h: U("Оберіть модель"), p: [U("Оберіть колір і варіант пам'яті та додайте товар у кошик.")] },
        { h: U("Надішліть замовлення"), p: [U("Оформіть кошик — текст замовлення скопіюється, і ви надішлете його нам у Direct. Або просто зателефонуйте: +380 97 846 53 39.")] },
        { h: U("Немає в наявності?"), p: [U("Швидко привеземо потрібну модель під замовлення.")] },
      ],
    },
    delivery: {
      title: U("Доставка і оплата"),
      lead: U("Доставляємо по всій Україні."),
      blocks: [
        { h: U("Доставка"), p: [U("Відправляємо по Україні. Службу й вартість доставки узгодимо при підтвердженні замовлення.")] },
        { h: U("Оплата"), p: [U("Повна оплата, частинами або з урахуванням Trade-in — узгодимо в Direct чи телефоном.")] },
        { h: U("Самовивіз"), p: [U("Магазин MY Touch у Бершаді, щодня 9:00–19:00.")] },
      ],
    },
    service: {
      title: U("Trade-in і сервіс"),
      lead: U("Старе — у Trade-in, зламане — у Touch сервіс."),
      blocks: [
        { h: U("Trade-in"), p: [U("Хочеш оновити iPhone? Напиши нам — оцінимо твій телефон і допоможемо підібрати новий.")] },
        { h: U("Touch сервіс"), p: [U("Ремонт техніки Apple у нашому сервісі.")] },
        { h: U("Захисна плівка"), p: [U("Клеїмо плівку точно під розмір екрана — смартфони, ноутбуки, планшети, автомобільні дисплеї до 17″.")] },
      ],
    },
    contacts: {
      title: U("Контакти"),
      lead: U("MY Touch — смартфони та аксесуари у Бершаді."),
      blocks: [
        { h: U("Телефон"), p: [U("+380 97 846 53 39")] },
        { h: U("Графік"), p: [U("Щодня 9:00–19:00")] },
        { h: U("Instagram"), p: [U("@my_touch_stoore — Direct для замовлень")] },
      ],
    },
  },
};
