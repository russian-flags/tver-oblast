# @russian-flags/tver-oblast

[English version](./README.en.md)

ESM-коллекция SVG-флагов городов Тверской области. Пакет можно использовать как npm-зависимость в JavaScript/TypeScript-проекте или как подключаемый набор SVG-файлов и ленивых загрузчиков.

[Список городов Тверской области](https://ru.wikipedia.org/wiki/Города_Тверской_области) содержит 23 записи. В пакет включено флагов — 22. Посёлки и сёла исключены.

Для части городов указан флаг округа или района. Реконструкции могут отличаться от оригиналов в деталях.

Файлы находятся в `assets/<slug>/index.svg`; при сборке их копии попадают в `dist/flags/<slug>.svg`.

## Состав коллекции

Не включены города Белый.

Названия городов в таблице превью ведут к источникам флагов. Подписи для атрибута `alt` хранятся в поле `flagAlt` в [`src/settlements.ts`](./src/settlements.ts).

Для следующих городов показаны флаги муниципальных образований — Нелидово. Прежние варианты доступны в файлах `assets/<slug>/alternative.svg`. Они не входят в API пакета.

## Превью

| Город | Флаг | Размер SVG | slug |
| --- | --- | ---: | --- |
| [Андреаполь](<https://commons.wikimedia.org/wiki/File:Flag_of_Andreapolsky_rayon_(Tver_oblast).png>) | <img src="./assets/andreapol/index.svg" width="120" alt="Андреаполь"> | 1,7 КБ | `andreapol` |
| [Бежецк](<https://commons.wikimedia.org/wiki/File:Flag_of_Bezhetsk_(Tver_oblast).png>) | <img src="./assets/bezhetsk/index.svg" width="120" alt="Бежецк"> | 7,0 КБ | `bezhetsk` |
| [Бологое](<https://commons.wikimedia.org/wiki/File:Flag_of_Bologoe_(Tver_oblast).png>) | <img src="./assets/bologoe/index.svg" width="120" alt="Бологое"> | 0,9 КБ | `bologoe` |
| [Весьегонск](<https://commons.wikimedia.org/wiki/File:Flag_of_Vesegonsky_rayon_(Tver_oblast).png>) | <img src="./assets/vesegonsk/index.svg" width="120" alt="Весьегонск"> | 27,4 КБ | `vesegonsk` |
| [Вышний Волочёк](<https://commons.wikimedia.org/wiki/File:Flag_of_Vyshny_Volochyok_(Tver_oblast).png>) | <img src="./assets/vyshniy-volochyok/index.svg" width="120" alt="Вышний Волочёк"> | 22,5 КБ | `vyshniy-volochyok` |
| [Западная Двина](<https://commons.wikimedia.org/wiki/File:Flag_of_Zapadnodvinsky_rayon_(Tver_oblast).png>) | <img src="./assets/zapadnaya-dvina/index.svg" width="120" alt="Западная Двина"> | 3,0 КБ | `zapadnaya-dvina` |
| [Зубцов](<https://commons.wikimedia.org/wiki/File:Flag_of_Zubtcov_(Tver_oblast).svg>) | <img src="./assets/zubtsov/index.svg" width="120" alt="Зубцов"> | 0,6 КБ | `zubtsov` |
| [Калязин](<https://commons.wikimedia.org/wiki/File:Flag_of_Kalyazinsky_rayon_(Tver_oblast).png>) | <img src="./assets/kalyazin/index.svg" width="120" alt="Калязин"> | 2,1 КБ | `kalyazin` |
| [Кашин](<https://commons.wikimedia.org/wiki/File:Flag_of_Kashin_(Tver_oblast).png>) | <img src="./assets/kashin/index.svg" width="120" alt="Кашин"> | 2,9 КБ | `kashin` |
| [Кимры](<https://commons.wikimedia.org/wiki/File:Flag_of_Kimry_(Tver_Oblast).png>) | <img src="./assets/kimry/index.svg" width="120" alt="Кимры"> | 1,7 КБ | `kimry` |
| [Конаково](<https://commons.wikimedia.org/wiki/File:Flag_of_Konakovo_(Tver_oblast)_(2010).svg>) | <img src="./assets/konakovo/index.svg" width="120" alt="Конаково"> | 0,2 КБ | `konakovo` |
| [Красный Холм](<https://commons.wikimedia.org/wiki/File:Flag_of_Krasnokholmsky_rayon_(Tver_oblast).png>) | <img src="./assets/krasny-kholm/index.svg" width="120" alt="Красный Холм"> | 10,2 КБ | `krasny-kholm` |
| [Кувшиново](<https://commons.wikimedia.org/wiki/File:Flag_of_Kuvshinovsky_rayon_(Tver_oblast).png>) | <img src="./assets/kuvshinovo/index.svg" width="120" alt="Кувшиново"> | 10,2 КБ | `kuvshinovo` |
| [Лихославль](<https://commons.wikimedia.org/wiki/File:Flag_of_Likhoslavlsky_rayon_(Tver_oblast).svg>) | <img src="./assets/likhoslavl/index.svg" width="120" alt="Лихославль"> | 0,4 КБ | `likhoslavl` |
| [Нелидово](<https://commons.wikimedia.org/wiki/File:Flag_of_Nelidovsky_rayon_(Tver_oblast).png>) | <img src="./assets/nelidovo/index.svg" width="120" alt="Нелидово"> | 12,5 КБ | `nelidovo` |
| [Осташков](<https://commons.wikimedia.org/wiki/File:Flag_of_Ostashkov_(Tver_oblast).png>) | <img src="./assets/ostashkov/index.svg" width="120" alt="Осташков"> | 19,6 КБ | `ostashkov` |
| [Ржев](<https://commons.wikimedia.org/wiki/File:RUS_Ржев_flag.png>) | <img src="./assets/rzhev/index.svg" width="120" alt="Ржев"> | 40,4 КБ | `rzhev` |
| [Старица](<https://commons.wikimedia.org/wiki/File:Flag_of_Staritcky_rayon_(Tver_oblast).png>) | <img src="./assets/staritsa/index.svg" width="120" alt="Старица"> | 23,6 КБ | `staritsa` |
| [Тверь](<https://commons.wikimedia.org/wiki/File:Flag_of_Tver.svg>) | <img src="./assets/tver/index.svg" width="120" alt="Тверь"> | 18,1 КБ | `tver` |
| [Торжок](<https://commons.wikimedia.org/wiki/File:Flag_of_Torzhok_(Tver_oblast).png>) | <img src="./assets/torzhok/index.svg" width="120" alt="Торжок"> | 1,4 КБ | `torzhok` |
| [Торопец](<https://commons.wikimedia.org/wiki/File:Flag_of_Toropetcky_rayon_(Tver_oblast).png>) | <img src="./assets/toropets/index.svg" width="120" alt="Торопец"> | 2,9 КБ | `toropets` |
| [Удомля](<https://commons.wikimedia.org/wiki/File:Flag_of_Udomelsky_rayon_(Tver_oblast).png>) | <img src="./assets/udomlya/index.svg" width="120" alt="Удомля"> | 3,3 КБ | `udomlya` |

## Возможности

- Метаданные и SVG-флаги городов в каталоге (22).
- ESM-сборка с TypeScript-типами.
- Ленивые загрузчики для каждого флага.
- Поиск флага по slug, коду, русскому/английскому названию или alias.
- Прямой импорт SVG-файлов через `flags/<slug>` или `svg/<slug>`.

## Установка

После публикации в npm:

```bash
npm install @russian-flags/tver-oblast
```

Для локальной проверки из другого проекта:

```bash
npm install /path/to/tver-oblast
```

## Быстрый старт

```js
import { loadFlag, settlements } from "@russian-flags/tver-oblast";

console.log(settlements[0]);
// {
//   "slug": "andreapol",
//   "code": "ANDREAPOL",
//   "nameRu": "Андреаполь",
//   "nameEn": "Andreapol",
//   "flagAlt": "Флаг Андреапольского муниципального округа",
//   "aliases": []
// }

const image = await loadFlag("tver", {
  alt: "Флаг города Тверь",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` — алиас для `loadFlagImage`. Функция лениво импортирует модуль нужного флага, создаёт `<img>` и по умолчанию задаёт `loading="lazy"` и `decoding="async"`.

API создания изображений (`loadFlag`, `loadFlagImage`, `createFlagImage`) рассчитан на браузер и требует глобальный `Image`/DOM. Метаданные и функции поиска можно использовать в Node.js без DOM.

## Подключение SVG напрямую

```js
import flagUrl from "@russian-flags/tver-oblast/flags/tver";
import svgUrl from "@russian-flags/tver-oblast/svg/tver";

console.log(flagUrl);
console.log(svgUrl);
```

Вариант с расширением тоже поддерживается:

```js
import flagUrl from "@russian-flags/tver-oblast/flags/tver.svg";
import svgUrl from "@russian-flags/tver-oblast/svg/tver.svg";
```

`flags/<slug>` и `svg/<slug>` указывают на один и тот же файл внутри пакета:

```text
dist/flags/<slug>.svg
```

Default-импорт SVG возвращает URL-строку и требует сборщик с поддержкой SVG-ассетов, например Vite, webpack или Parcel. Нативный Node.js не импортирует `.svg` как JavaScript-модуль; для него используйте API метаданных или обычный путь к файлу.

После публикации пакет также можно использовать как источник SVG через npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/tver-oblast@0.1.0/dist/flags/tver.svg" alt="Флаг города Тверь" />
```

## Поиск города

В большинство функций можно передавать:

- slug: `"vyshniy-volochyok"`;
- код: `"VYSHNIY_VOLOCHYOK"`;
- русское название: `"Вышний Волочёк"`;
- английское название: `"Vyshniy Volochyok"`;
- alias: `"Vyshniy Volochek"`.

```js
import {
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "@russian-flags/tver-oblast";

console.log(settlements.length); // 22
console.log(settlementSlugs.includes("tver")); // true

console.log(resolveSettlementSlug("TVER")); // "tver"
console.log(resolveSettlementSlug("Тверь")); // "tver"
console.log(resolveSettlementSlug("VYSHNIY_VOLOCHYOK")); // "vyshniy-volochyok"
console.log(resolveSettlementSlug("Vyshniy Volochek")); // "vyshniy-volochyok"
console.log(resolveSettlementSlug("unknown")); // undefined
```

Ввод нормализуется: пробелы по краям удаляются, регистр не важен, `ё` считается как `е`, пробелы и `_` заменяются на `-`.

## Preload

`preloadFlag` запускает загрузку модуля SVG без ожидания результата. Это удобно на `hover`, `focus` или перед появлением строки во viewport.

```js
import { preloadFlag } from "@russian-flags/tver-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("tver");
});
```

Неизвестные значения игнорируются и не выбрасывают ошибку.

## API

| Экспорт | Описание |
| --- | --- |
| `settlements` | Массив метаданных `{ slug, code, nameRu, nameEn, flagAlt, aliases }`. |
| `settlementSlugs` | Массив всех доступных slug. |
| `normalizeSettlementInput(input)` | Нормализует пользовательский ввод перед поиском. |
| `resolveSettlementSlug(input)` | Возвращает slug по slug, коду, названию или alias. |
| `getFlagModuleLoader(input)` | Возвращает ленивый загрузчик модуля флага или `undefined`. |
| `loadFlagModule(input)` | Лениво импортирует модуль флага. Бросает ошибку для неизвестного значения. |
| `loadFlagImage(input, options)` | В браузере загружает флаг и возвращает `HTMLImageElement`; отклоняет Promise для неизвестного значения. |
| `loadFlag(input, options)` | Алиас для `loadFlagImage` с тем же поведением. |
| `preloadFlag(input)` | Запускает загрузку модуля без ожидания результата. |
| `createFlagImage(src, defaultAlt, options)` | Создаёт и настраивает `<img>` для SVG-флага. |

## Типы

```ts
import type {
  FlagImageOptions,
  FlagImageAttributeValue,
  FlagImageFactory,
  FlagModule,
  SettlementInput,
  SettlementMeta,
  SettlementSlug,
} from "@russian-flags/tver-oblast";
```

## Демо

```bash
cd examples
npm install
npm run dev
```

Vite откроет страницу примера в браузере. В отличие от npm API пакета, пример отображает SVG напрямую из `assets`.

## Разработка

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Сборка:

1. `scripts/build-source.js` читает `src/settlements.ts`, проверяет `assets/<slug>/index.svg` и генерирует TypeScript-исходники.
2. `scripts/build.js` собирает JavaScript через `esbuild` и копирует SVG в `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` генерирует `.d.ts` в `dist`.

Чтобы обновить флаг, замените файл `assets/<slug>/index.svg` и запустите `npm run build`. Сохраните у SVG атрибуты `xmlns="http://www.w3.org/2000/svg"` и `viewBox`: они нужны для проверки и масштабирования.

Каталог `examples/` исключён из npm-пакета через поле `files` в `package.json` и дополнительно через `.npmignore`.

## Репозиторий

- GitHub: <https://github.com/russian-flags/tver-oblast>
- Issues: <https://github.com/russian-flags/tver-oblast/issues>

## Лицензия

Код пакета распространяется по лицензии MIT. SVG-флаги изображают официальные муниципальные символы и не лицензируются этим пакетом на условиях MIT. Использование названий, эмблем и официальных символов может регулироваться отдельно; подробности см. в [LICENSE](./LICENSE).
