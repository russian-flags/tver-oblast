import type { SettlementMeta, SettlementSlug } from "./types.js";

export const settlements = Object.freeze([
  {
    "slug": "andreapol",
    "code": "ANDREAPOL",
    "nameRu": "Андреаполь",
    "nameEn": "Andreapol",
    "aliases": []
  },
  {
    "slug": "bezhetsk",
    "code": "BEZHETSK",
    "nameRu": "Бежецк",
    "nameEn": "Bezhetsk",
    "aliases": []
  },
  {
    "slug": "bologoe",
    "code": "BOLOGOE",
    "nameRu": "Бологое",
    "nameEn": "Bologoe",
    "aliases": []
  },
  {
    "slug": "vesegonsk",
    "code": "VESEGONSK",
    "nameRu": "Весьегонск",
    "nameEn": "Vesegonsk",
    "aliases": []
  },
  {
    "slug": "vyshniy-volochyok",
    "code": "VYSHNIY_VOLOCHYOK",
    "nameRu": "Вышний Волочёк",
    "nameEn": "Vyshniy Volochyok",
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
    "aliases": []
  },
  {
    "slug": "zubtsov",
    "code": "ZUBTSOV",
    "nameRu": "Зубцов",
    "nameEn": "Zubtsov",
    "aliases": []
  },
  {
    "slug": "kalyazin",
    "code": "KALYAZIN",
    "nameRu": "Калязин",
    "nameEn": "Kalyazin",
    "aliases": []
  },
  {
    "slug": "kashin",
    "code": "KASHIN",
    "nameRu": "Кашин",
    "nameEn": "Kashin",
    "aliases": []
  },
  {
    "slug": "kimry",
    "code": "KIMRY",
    "nameRu": "Кимры",
    "nameEn": "Kimry",
    "aliases": []
  },
  {
    "slug": "konakovo",
    "code": "KONAKOVO",
    "nameRu": "Конаково",
    "nameEn": "Konakovo",
    "aliases": []
  },
  {
    "slug": "krasny-kholm",
    "code": "KRASNY_KHOLM",
    "nameRu": "Красный Холм",
    "nameEn": "Krasny Kholm",
    "aliases": []
  },
  {
    "slug": "kuvshinovo",
    "code": "KUVSHINOVO",
    "nameRu": "Кувшиново",
    "nameEn": "Kuvshinovo",
    "aliases": []
  },
  {
    "slug": "likhoslavl",
    "code": "LIKHOSLAVL",
    "nameRu": "Лихославль",
    "nameEn": "Likhoslavl",
    "aliases": []
  },
  {
    "slug": "nelidovo",
    "code": "NELIDOVO",
    "nameRu": "Нелидово",
    "nameEn": "Nelidovo",
    "aliases": []
  },
  {
    "slug": "ostashkov",
    "code": "OSTASHKOV",
    "nameRu": "Осташков",
    "nameEn": "Ostashkov",
    "aliases": []
  },
  {
    "slug": "rzhev",
    "code": "RZHEV",
    "nameRu": "Ржев",
    "nameEn": "Rzhev",
    "aliases": []
  },
  {
    "slug": "staritsa",
    "code": "STARITSA",
    "nameRu": "Старица",
    "nameEn": "Staritsa",
    "aliases": []
  },
  {
    "slug": "tver",
    "code": "TVER",
    "nameRu": "Тверь",
    "nameEn": "Tver",
    "aliases": []
  },
  {
    "slug": "torzhok",
    "code": "TORZHOK",
    "nameRu": "Торжок",
    "nameEn": "Torzhok",
    "aliases": []
  },
  {
    "slug": "toropets",
    "code": "TOROPETS",
    "nameRu": "Торопец",
    "nameEn": "Toropets",
    "aliases": []
  },
  {
    "slug": "udomlya",
    "code": "UDOMLYA",
    "nameRu": "Удомля",
    "nameEn": "Udomlya",
    "aliases": []
  }
]) as readonly SettlementMeta[];

export const settlementSlugs = Object.freeze(settlements.map((settlement) => settlement.slug)) as readonly SettlementSlug[];
