import assert from "node:assert/strict";
import { createFlagImage } from "../dist/image.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

const defaultImage = createFlagImage("/flags/tver.svg", "Флаг города: Тверь");
assert.ok(defaultImage instanceof ImageCtor);
assert.equal(defaultImage.src, "/flags/tver.svg");
assert.equal(defaultImage.alt, "Флаг города: Тверь");
assert.equal(defaultImage.decoding, "async");
assert.equal(defaultImage.loading, "lazy");

const customImage = createFlagImage("/flags/tver.svg", "Флаг города: Тверь", {
  alt: "Флаг города Тверь",
  decoding: "sync",
  loading: "eager",
  className: "flag-image",
  title: "Тверь",
  id: "tver-flag",
  width: 320,
  height: 200,
  style: {
    objectFit: "contain",
    backgroundColor: "transparent",
    borderWidth: null,
  },
  dataset: {
    slug: "tver",
    index: 1,
    active: true,
    hidden: false,
  },
  attributes: {
    "aria-hidden": true,
    "data-id": 123,
    draggable: false,
    role: null,
  },
});

assert.equal(customImage.alt, "Флаг города Тверь");
assert.equal(customImage.decoding, "sync");
assert.equal(customImage.loading, "eager");
assert.equal(customImage.className, "flag-image");
assert.equal(customImage.title, "Тверь");
assert.equal(customImage.id, "tver-flag");
assert.equal(customImage.width, 320);
assert.equal(customImage.height, 200);

assert.equal(customImage.style.values.get("object-fit"), "contain");
assert.equal(customImage.style.values.get("background-color"), "transparent");
assert.equal(customImage.style.values.has("border-width"), false);

assert.equal(customImage.dataset.slug, "tver");
assert.equal(customImage.dataset.index, "1");
assert.equal(customImage.dataset.active, "");
assert.equal("hidden" in customImage.dataset, false);

assert.equal(customImage.getAttribute("aria-hidden"), "");
assert.equal(customImage.getAttribute("data-id"), "123");
assert.equal(customImage.getAttribute("draggable"), null);
assert.equal(customImage.getAttribute("role"), null);
