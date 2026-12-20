import assert from "node:assert/strict";
import {
  normalizeSettlementInput,
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "../dist/meta.js";

assert.ok(Object.isFrozen(settlements), "settlements should be frozen");
assert.ok(Object.isFrozen(settlementSlugs), "settlementSlugs should be frozen");
assert.equal(settlements.length, 22);
assert.equal(settlementSlugs.length, settlements.length);
assert.deepEqual(
  settlementSlugs,
  settlements.map((settlement) => settlement.slug)
);
assert.equal(new Set(settlementSlugs).size, settlementSlugs.length);

assert.deepEqual(settlementSlugs, [
  "andreapol",
  "bezhetsk",
  "bologoe",
  "vesegonsk",
  "vyshniy-volochyok",
  "zapadnaya-dvina",
  "zubtsov",
  "kalyazin",
  "kashin",
  "kimry",
  "konakovo",
  "krasny-kholm",
  "kuvshinovo",
  "likhoslavl",
  "nelidovo",
  "ostashkov",
  "rzhev",
  "staritsa",
  "tver",
  "torzhok",
  "toropets",
  "udomlya"
]);

assert.equal(normalizeSettlementInput("  TVER  "), "tver");
assert.equal(normalizeSettlementInput("VYSHNIY_VOLOCHYOK"), "vyshniy-volochyok");
assert.equal(normalizeSettlementInput("Ёлка_Тест"), "елка-тест");

for (const settlement of settlements) {
  assert.equal(typeof settlement.nameRu, "string");
  assert.equal(typeof settlement.nameEn, "string");
  assert.ok(Array.isArray(settlement.aliases), "settlement aliases should be an array");
  assert.equal(resolveSettlementSlug(settlement.slug), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.code), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameRu), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameEn), settlement.slug);
  for (const alias of settlement.aliases) {
    assert.equal(resolveSettlementSlug(alias), settlement.slug);
  }
}

assert.equal(resolveSettlementSlug(" Тверь "), "tver");
assert.equal(resolveSettlementSlug("TVER"), "tver");
assert.equal(resolveSettlementSlug("VYSHNIY_VOLOCHYOK"), "vyshniy-volochyok");
assert.equal(resolveSettlementSlug("Вышний Волочёк"), "vyshniy-volochyok");
assert.equal(resolveSettlementSlug("Vyshniy Volochek"), "vyshniy-volochyok");
assert.equal(resolveSettlementSlug("unknown"), undefined);
