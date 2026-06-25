export type Lang = "en" | "ar";

export const LANGS: Lang[] = ["en", "ar"];

// WhatsApp international number (Saudi). Display form: +966560604424
export const WHATSAPP_E164 = "966560604424";
export const WHATSAPP_DISPLAY = "+966560604424";

const WHATSAPP_MESSAGES: Record<Lang, string> = {
  en: "Hi Mimi Crunch!\nI'd like to place an order.",
  ar: "مرحبًا ميمي كرنش،\nأرغب في طلب جرانولا.",
};

/** Builds a wa.me link with the language-appropriate pre-filled message. */
export function whatsappHref(lang: Lang): string {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
    WHATSAPP_MESSAGES[lang],
  )}`;
}

type Feature = { title: string; body: string };

export interface Dictionary {
  dir: "ltr" | "rtl";
  langLabel: string;
  switchTo: string;
  brand: string;
  tagline: string;
  nav: {
    home: string;
    about: string;
    granola: string;
    why: string;
    contact: string;
    order: string;
    menu: string;
    close: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    order: string;
    secondary: string;
    note: string;
  };
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    tags: string[];
  };
  granola: {
    eyebrow: string;
    title: string;
    productName: string;
    ingredientsLabel: string;
    ingredients: string[];
    badge: string;
    badgeNote: string;
    order: string;
  };
  why: {
    eyebrow: string;
    title: string;
    features: Feature[];
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    order: string;
    phoneLabel: string;
  };
  footer: {
    tagline: string;
    rights: string;
    madeWith: string;
    links: string;
  };
  loading: string;
}

export const dict: Record<Lang, Dictionary> = {
  en: {
    dir: "ltr",
    langLabel: "English",
    switchTo: "العربية",
    brand: "Mimi Crunch",
    tagline: "Homemade Granola",
    nav: {
      home: "Home",
      about: "About",
      granola: "Our Granola",
      why: "Why Mimi Crunch",
      contact: "Contact",
      order: "Order Now",
      menu: "Open menu",
      close: "Close menu",
    },
    hero: {
      eyebrow: "Homemade Granola",
      headline: "Homemade Granola, Made with Love",
      sub: "Freshly baked homemade granola prepared in small batches using carefully selected premium ingredients for the perfect crunch.",
      order: "Order on WhatsApp",
      secondary: "Why Mimi Crunch",
      note: "Small batches · No added sugar · Always fresh",
    },
    about: {
      eyebrow: "Our Story",
      title: "It started with one simple idea",
      body: [
        "Mimi Crunch started with one simple idea: to create homemade granola that is fresh, delicious, wholesome, and prepared with love.",
        "Every batch is handcrafted using carefully selected ingredients to ensure exceptional taste and quality.",
      ],
      tags: ["Small batches", "Premium ingredients", "Always fresh"],
    },
    granola: {
      eyebrow: "Our Granola",
      title: "Made to be your new favourite",
      productName: "Classic Granola",
      ingredientsLabel: "Ingredients",
      ingredients: ["Oats", "Cashews", "Almonds", "Pumpkin Seeds", "Chia Seeds", "Pecans"],
      badge: "No Added Sugar",
      badgeNote: "Naturally wholesome — sweetened only by the goodness inside.",
      order: "Order on WhatsApp",
    },
    why: {
      eyebrow: "Why Mimi Crunch",
      title: "Little reasons to love every jar",
      features: [
        { title: "Freshly Homemade", body: "Baked by hand and packed fresh — never mass-produced." },
        { title: "Premium Ingredients", body: "Only carefully selected oats, nuts, and seeds." },
        { title: "No Added Sugar", body: "Wholesome by nature, with no added sugar at all." },
        { title: "Small Batch", body: "Tiny batches mean real attention in every jar." },
        { title: "Made with Love", body: "A homemade recipe prepared with genuine care." },
        { title: "Crunchy & Delicious", body: "Golden, crunchy clusters in every single bite." },
      ],
    },
    contact: {
      eyebrow: "Order Now",
      title: "Hungry for a crunch?",
      body: "Placing an order takes seconds. Tap below to message us on WhatsApp — we'll sort out flavours, quantity, and delivery from there.",
      order: "Order on WhatsApp",
      phoneLabel: "Or message us directly",
    },
    footer: {
      tagline: "Homemade Granola",
      rights: "All rights reserved.",
      madeWith: "Made with love.",
      links: "Explore",
    },
    loading: "Mimi Crunch",
  },
  ar: {
    dir: "rtl",
    langLabel: "العربية",
    switchTo: "English",
    brand: "ميمي كرنش",
    tagline: "جرانولا منزلية",
    nav: {
      home: "الرئيسية",
      about: "من نحن",
      granola: "الجرانولا",
      why: "لماذا ميمي كرنش",
      contact: "تواصل معنا",
      order: "اطلب الآن",
      menu: "فتح القائمة",
      close: "إغلاق القائمة",
    },
    hero: {
      eyebrow: "جرانولا منزلية",
      headline: "جرانولا منزلية مصنوعة بحب",
      sub: "جرانولا منزلية تُحضّر بكميات صغيرة باستخدام مكونات مختارة بعناية لتمنحك مذاقًا طازجًا ومقرمشًا في كل مرة.",
      order: "اطلب عبر واتساب",
      secondary: "لماذا ميمي كرنش",
      note: "كميات صغيرة · بدون سكر مضاف · طازجة دائمًا",
    },
    about: {
      eyebrow: "قصتنا",
      title: "بدأت بفكرة بسيطة",
      body: [
        "بدأت ميمي كرنش بفكرة بسيطة: صناعة جرانولا منزلية طازجة ولذيذة باستخدام أفضل المكونات، وتحضيرها بكل حب واهتمام.",
        "كل دفعة تُحضَّر يدويًا باستخدام مكونات مختارة بعناية لضمان مذاق وجودة استثنائيين.",
      ],
      tags: ["كميات صغيرة", "مكونات فاخرة", "طازجة دائمًا"],
    },
    granola: {
      eyebrow: "الجرانولا",
      title: "صُنعت لتكون المفضلة لديك",
      productName: "جرانولا كلاسيك",
      ingredientsLabel: "المكونات",
      ingredients: ["شوفان", "كاجو", "لوز", "بذور اليقطين", "بذور الشيا", "بيكان"],
      badge: "بدون سكر مضاف",
      badgeNote: "صحية بطبيعتها — تستمد حلاوتها من مكوناتها فقط.",
      order: "اطلب عبر واتساب",
    },
    why: {
      eyebrow: "لماذا ميمي كرنش",
      title: "أسباب صغيرة تجعلك تحب كل عبوة",
      features: [
        { title: "جرانولا منزلية طازجة", body: "تُخبز يدويًا وتُعبّأ طازجة — وليست منتجة بكميات ضخمة." },
        { title: "مكونات عالية الجودة", body: "شوفان ومكسرات وبذور مختارة بعناية فقط." },
        { title: "بدون سكر مضاف", body: "صحية بطبيعتها، وبدون أي سكر مضاف على الإطلاق." },
        { title: "تحضير بكميات صغيرة", body: "الكميات الصغيرة تعني عناية حقيقية بكل عبوة." },
        { title: "مصنوعة بحب", body: "وصفة منزلية تُحضَّر باهتمام صادق." },
        { title: "مقرمشة ولذيذة", body: "قطع ذهبية مقرمشة في كل قضمة." },
      ],
    },
    contact: {
      eyebrow: "اطلب الآن",
      title: "تشتهي القرمشة؟",
      body: "الطلب يستغرق ثوانٍ. اضغط بالأسفل لمراسلتنا عبر واتساب — وسنتفق على النكهات والكمية والتوصيل من هناك.",
      order: "اطلب عبر واتساب",
      phoneLabel: "أو راسلنا مباشرة",
    },
    footer: {
      tagline: "جرانولا منزلية",
      rights: "جميع الحقوق محفوظة.",
      madeWith: "مصنوعة بحب.",
      links: "تصفّح",
    },
    loading: "ميمي كرنش",
  },
};
