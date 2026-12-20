# @russian-flags/tver-oblast

[Русская версия](./README.md)

Native ESM collection of SVG city flags and city metadata for Tver Oblast, Russia. The package can be used as an npm dependency in JavaScript/TypeScript projects or as a local set of SVG files and lazy loaders.

The [city list](https://ru.wikipedia.org/wiki/Города_Тверской_области) contains 23 cities. The package includes 22 flags. Townships and villages are excluded.

Some entries represent the surrounding municipality. See the [source records](assets/sources.json) for scope and provenance. Reconstructions may differ in detail.

Files live at `assets/<slug>/index.svg`, and the build copies them to `dist/flags/<slug>.svg`.

## Coverage

See the source file for municipal attribution and original image links. No flag is bundled for Bely.

Each flag lives at `assets/<slug>/index.svg`. The [source records](assets/sources.json) include source URLs and processing steps.

Municipal flags are shown for Nelidovo. Earlier designs are preserved in `assets/<slug>/alternative.svg` and are excluded from the package API.

## Preview

| City | Flag | slug |
| --- | --- | --- |
| Andreapol | <img src="./assets/andreapol/index.svg" width="120" alt="Andreapol"> | `andreapol` |
| Bezhetsk | <img src="./assets/bezhetsk/index.svg" width="120" alt="Bezhetsk"> | `bezhetsk` |
| Bologoe | <img src="./assets/bologoe/index.svg" width="120" alt="Bologoe"> | `bologoe` |
| Vesegonsk | <img src="./assets/vesegonsk/index.svg" width="120" alt="Vesegonsk"> | `vesegonsk` |
| Vyshniy Volochyok | <img src="./assets/vyshniy-volochyok/index.svg" width="120" alt="Vyshniy Volochyok"> | `vyshniy-volochyok` |
| Zapadnaya Dvina | <img src="./assets/zapadnaya-dvina/index.svg" width="120" alt="Zapadnaya Dvina"> | `zapadnaya-dvina` |
| Zubtsov | <img src="./assets/zubtsov/index.svg" width="120" alt="Zubtsov"> | `zubtsov` |
| Kalyazin | <img src="./assets/kalyazin/index.svg" width="120" alt="Kalyazin"> | `kalyazin` |
| Kashin | <img src="./assets/kashin/index.svg" width="120" alt="Kashin"> | `kashin` |
| Kimry | <img src="./assets/kimry/index.svg" width="120" alt="Kimry"> | `kimry` |
| Konakovo | <img src="./assets/konakovo/index.svg" width="120" alt="Konakovo"> | `konakovo` |
| Krasny Kholm | <img src="./assets/krasny-kholm/index.svg" width="120" alt="Krasny Kholm"> | `krasny-kholm` |
| Kuvshinovo | <img src="./assets/kuvshinovo/index.svg" width="120" alt="Kuvshinovo"> | `kuvshinovo` |
| Likhoslavl | <img src="./assets/likhoslavl/index.svg" width="120" alt="Likhoslavl"> | `likhoslavl` |
| Nelidovo | <img src="./assets/nelidovo/index.svg" width="120" alt="Nelidovo"> | `nelidovo` |
| Ostashkov | <img src="./assets/ostashkov/index.svg" width="120" alt="Ostashkov"> | `ostashkov` |
| Rzhev | <img src="./assets/rzhev/index.svg" width="120" alt="Rzhev"> | `rzhev` |
| Staritsa | <img src="./assets/staritsa/index.svg" width="120" alt="Staritsa"> | `staritsa` |
| Tver | <img src="./assets/tver/index.svg" width="120" alt="Tver"> | `tver` |
| Torzhok | <img src="./assets/torzhok/index.svg" width="120" alt="Torzhok"> | `torzhok` |
| Toropets | <img src="./assets/toropets/index.svg" width="120" alt="Toropets"> | `toropets` |
| Udomlya | <img src="./assets/udomlya/index.svg" width="120" alt="Udomlya"> | `udomlya` |

## Features

- Metadata and SVG flags for 22 cities.
- ESM build with TypeScript types.
- Lazy loaders for every flag.
- Flag lookup by slug, code, Russian/English name, or alias.
- Direct SVG imports through `flags/<slug>` or `svg/<slug>`.

## Installation

After publication to npm:

```bash
npm install @russian-flags/tver-oblast
```

For a local check from a separate consumer project:

```bash
npm install /path/to/tver-oblast
```

## Quick Start

```js
import { loadFlag, settlements } from "@russian-flags/tver-oblast";

console.log(settlements[0]);
// {
//   "slug": "andreapol",
//   "code": "ANDREAPOL",
//   "nameRu": "Андреаполь",
//   "nameEn": "Andreapol",
//   "aliases": []
// }

const image = await loadFlag("tver", {
  alt: "Flag of Tver",
  className: "flag",
});

document.body.append(image);
```

`loadFlag` is an alias for `loadFlagImage`. It lazily imports the requested flag module, creates an `<img>`, and sets `loading="lazy"` and `decoding="async"` by default.

The image creation APIs target browsers and require a global `Image`/DOM. Metadata and lookup helpers work in Node.js without a DOM.

## Direct SVG Imports

```js
import flagUrl from "@russian-flags/tver-oblast/flags/tver";
import svgUrl from "@russian-flags/tver-oblast/svg/tver";

console.log(flagUrl);
console.log(svgUrl);
```

The extension variant is supported too:

```js
import flagUrl from "@russian-flags/tver-oblast/flags/tver.svg";
import svgUrl from "@russian-flags/tver-oblast/svg/tver.svg";
```

`flags/<slug>` and `svg/<slug>` point to the same package file:

```text
dist/flags/<slug>.svg
```

Default-importing an SVG returns a URL string and requires a bundler with SVG asset support, such as Vite, webpack, or Parcel. Native Node.js does not import `.svg` files as JavaScript modules; use the metadata API or a regular file path there.

After publication, the package can also serve SVG files through an npm CDN:

```html
<img src="https://unpkg.com/@russian-flags/tver-oblast@0.1.0/dist/flags/tver.svg" alt="Flag of Tver" />
```

## City Lookup

Most functions accept:

- slug: `"vyshniy-volochyok"`;
- code: `"VYSHNIY_VOLOCHYOK"`;
- Russian name: `"Вышний Волочёк"`;
- English name: `"Vyshniy Volochyok"`;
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

Input is normalized: leading/trailing whitespace is trimmed, case does not matter, `ё` is treated as `е`, and spaces or `_` are replaced with `-`.

## Preload

`preloadFlag` starts loading an SVG module without waiting for it. This is useful on `hover`, `focus`, or before a row enters the viewport.

```js
import { preloadFlag } from "@russian-flags/tver-oblast";

button.addEventListener("pointerenter", () => {
  preloadFlag("tver");
});
```

Unknown values are ignored and do not throw.

## API

| Export | Description |
| --- | --- |
| `settlements` | Metadata array `{ slug, code, nameRu, nameEn, aliases }`. |
| `settlementSlugs` | Array of all available slugs. |
| `normalizeSettlementInput(input)` | Normalizes user input before lookup. |
| `resolveSettlementSlug(input)` | Returns a slug by slug, code, name, or alias. |
| `getFlagModuleLoader(input)` | Returns a lazy flag module loader or `undefined`. |
| `loadFlagModule(input)` | Lazily imports a flag module and throws for unknown input. |
| `loadFlagImage(input, options)` | Loads a flag in the browser and returns an `HTMLImageElement`; rejects for unknown input. |
| `loadFlag(input, options)` | Alias for `loadFlagImage` with the same behavior. |
| `preloadFlag(input)` | Starts module loading without awaiting it. |
| `createFlagImage(src, defaultAlt, options)` | Creates and configures an `<img>` for an SVG flag. |

## Types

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

## Demo

```bash
cd examples
npm install
npm run dev
```

Vite opens the example page in the browser. Unlike the package npm API, the example displays SVG directly from `assets`.

## Development

```bash
npm install
npm run build
npm test
npm run typecheck
npm run pack:dry
npm run release:check
```

Build flow:

1. `scripts/build-source.js` reads `src/settlements.ts`, checks `assets/<slug>/index.svg`, and generates TypeScript sources.
2. `scripts/build.js` builds JavaScript with `esbuild` and copies SVG files to `dist/flags/<slug>.svg`.
3. `tsc -p tsconfig.build.json` emits `.d.ts` files into `dist`.

To update a flag, replace `assets/<slug>/index.svg` and run `npm run build`. Keep the `xmlns="http://www.w3.org/2000/svg"` and `viewBox` attributes for validation and scaling.

The `examples/` directory is excluded from the npm package by `package.json#files` and explicitly by `.npmignore`.

## Repository

- GitHub: <https://github.com/russian-flags/tver-oblast>
- Issues: <https://github.com/russian-flags/tver-oblast/issues>

## License

Package code is MIT-licensed. The SVG flags depict official municipal symbols and are not licensed under MIT by this package. Use of names, emblems, and official symbols may be regulated separately; see [LICENSE](./LICENSE) for details.
