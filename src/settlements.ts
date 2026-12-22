import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "andreapol",
    "code": "ANDREAPOL",
    "nameRu": "Андреаполь",
    "nameEn": "Andreapol",
    "flagAlt": "Флаг Андреапольского муниципального округа",
    "aliases": []
  },
  {
    "slug": "bezhetsk",
    "code": "BEZHETSK",
    "nameRu": "Бежецк",
    "nameEn": "Bezhetsk",
    "flagAlt": "Флаг городского поселения — город Бежецк Бежецкого района",
    "aliases": []
  },
  {
    "slug": "bologoe",
    "code": "BOLOGOE",
    "nameRu": "Бологое",
    "nameEn": "Bologoe",
    "flagAlt": "Флаг городского поселения город Бологое Бологовского района",
    "aliases": []
  },
  {
    "slug": "vesegonsk",
    "code": "VESEGONSK",
    "nameRu": "Весьегонск",
    "nameEn": "Vesegonsk",
    "flagAlt": "Флаг Весьегонского муниципального округа",
    "aliases": []
  },
  {
    "slug": "vyshniy-volochyok",
    "code": "VYSHNIY_VOLOCHYOK",
    "nameRu": "Вышний Волочёк",
    "nameEn": "Vyshniy Volochyok",
    "flagAlt": "Флаг Вышневолоцкого городского округа",
    "aliases": [
      "Vyshniy Volochek",
      "Вышний Волочек"
    ]
  },
  {
    "slug": "zapadnaya-dvina",
    "code": "ZAPADNAYA_DVINA",
    "nameRu": "Западная Двина",
    "nameEn": "Zapadnaya Dvina",
    "flagAlt": "Флаг Западнодвинского муниципального округа",
    "aliases": []
  },
  {
    "slug": "zubtsov",
    "code": "ZUBTSOV",
    "nameRu": "Зубцов",
    "nameEn": "Zubtsov",
    "flagAlt": "Флаг городского поселения город Зубцов Зубцовского района",
    "aliases": []
  },
  {
    "slug": "kalyazin",
    "code": "KALYAZIN",
    "nameRu": "Калязин",
    "nameEn": "Kalyazin",
    "flagAlt": "Флаг муниципального образования «Калязинский район»",
    "aliases": []
  },
  {
    "slug": "kashin",
    "code": "KASHIN",
    "nameRu": "Кашин",
    "nameEn": "Kashin",
    "flagAlt": "Флаг · Кашин",
    "aliases": []
  },
  {
    "slug": "kimry",
    "code": "KIMRY",
    "nameRu": "Кимры",
    "nameEn": "Kimry",
    "flagAlt": "Флаг муниципального образования «Город Кимры»",
    "aliases": []
  },
  {
    "slug": "konakovo",
    "code": "KONAKOVO",
    "nameRu": "Конаково",
    "nameEn": "Konakovo",
    "flagAlt": "Флаг муниципального образования город Конаково Конаковского района",
    "aliases": []
  },
  {
    "slug": "krasny-kholm",
    "code": "KRASNY_KHOLM",
    "nameRu": "Красный Холм",
    "nameEn": "Krasny Kholm",
    "flagAlt": "Флаг Краснохолмского муниципального округа",
    "aliases": []
  },
  {
    "slug": "kuvshinovo",
    "code": "KUVSHINOVO",
    "nameRu": "Кувшиново",
    "nameEn": "Kuvshinovo",
    "flagAlt": "Флаг муниципального образования «Кувшиновский район»",
    "aliases": []
  },
  {
    "slug": "likhoslavl",
    "code": "LIKHOSLAVL",
    "nameRu": "Лихославль",
    "nameEn": "Likhoslavl",
    "flagAlt": "Флаг Лихославльского муниципального округа",
    "aliases": []
  },
  {
    "slug": "nelidovo",
    "code": "NELIDOVO",
    "nameRu": "Нелидово",
    "nameEn": "Nelidovo",
    "flagAlt": "Флаг Нелидовского городского округа",
    "aliases": []
  },
  {
    "slug": "ostashkov",
    "code": "OSTASHKOV",
    "nameRu": "Осташков",
    "nameEn": "Ostashkov",
    "flagAlt": "Флаг · Осташков",
    "aliases": []
  },
  {
    "slug": "rzhev",
    "code": "RZHEV",
    "nameRu": "Ржев",
    "nameEn": "Rzhev",
    "flagAlt": "Флаг · Ржев",
    "aliases": []
  },
  {
    "slug": "staritsa",
    "code": "STARITSA",
    "nameRu": "Старица",
    "nameEn": "Staritsa",
    "flagAlt": "Флаг муниципального образования «Старицкий район»",
    "aliases": []
  },
  {
    "slug": "tver",
    "code": "TVER",
    "nameRu": "Тверь",
    "nameEn": "Tver",
    "flagAlt": "Флаг · Тверь",
    "aliases": []
  },
  {
    "slug": "torzhok",
    "code": "TORZHOK",
    "nameRu": "Торжок",
    "nameEn": "Torzhok",
    "flagAlt": "Флаг муниципального образования город Торжок",
    "aliases": []
  },
  {
    "slug": "toropets",
    "code": "TOROPETS",
    "nameRu": "Торопец",
    "nameEn": "Toropets",
    "flagAlt": "Флаг муниципального образования «Торопецкий район»",
    "aliases": []
  },
  {
    "slug": "udomlya",
    "code": "UDOMLYA",
    "nameRu": "Удомля",
    "nameEn": "Udomlya",
    "flagAlt": "Флаг Удомельского городского округа",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
