import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateKest } from "../lib/kest-estimate.ts";

const simple = {
  dividends: 100,
  gains: 0,
  losses: 60,
  deemedDistributions: 0,
  foreignTax: 15,
  uniformForeignDividends: true,
  treatyRatePercent: 15,
};
const money = (value) => Number(value.toFixed(2));

test("credits only tax attributable to dividends remaining after losses", () => {
  const result = estimateKest(simple);
  assert.equal(result.taxableBase, 40);
  assert.equal(result.grossKest, 11);
  assert.equal(result.foreignCredit, 6);
  assert.equal(result.netKest, 5);
});

test("prorates actual withholding when below the treaty cap", () => {
  assert.equal(estimateKest({ ...simple, foreignTax: 10 }).foreignCredit, 4);
});

test("respects the treaty cap and the Austrian tax cap", () => {
  assert.equal(estimateKest({ ...simple, foreignTax: 35, treatyRatePercent: 10 }).foreignCredit, 4);
  assert.equal(estimateKest({ ...simple, foreignTax: 35, treatyRatePercent: 35 }).foreignCredit, 11);
});

test("does not claim a credit or a net estimate for ambiguous cases", () => {
  for (const changes of [
    { gains: 50 },
    { deemedDistributions: 50 },
    { uniformForeignDividends: false },
    { treatyRatePercent: null },
    { treatyRatePercent: NaN },
    { treatyRatePercent: 101 },
    { dividends: 0, gains: 100 },
  ]) {
    const result = estimateKest({ ...simple, ...changes });
    assert.equal(result.foreignCredit, null);
    assert.equal(result.netKest, null);
    assert.ok(result.grossKest > 0);
  }
});

test("preserves ordinary estimates and handles a fully offset base", () => {
  const noWithholding = estimateKest({ ...simple, foreignTax: 0, gains: 50 });
  assert.equal(noWithholding.foreignCredit, 0);
  assert.equal(money(noWithholding.netKest), 24.75);
  const noLosses = estimateKest({ ...simple, losses: 0, gains: 50 });
  assert.equal(noLosses.foreignCredit, 15);
  assert.equal(money(noLosses.netKest), 26.25);
  const fullyOffset = estimateKest({ ...simple, losses: 200 });
  assert.equal(fullyOffset.foreignCredit, 0);
  assert.equal(fullyOffset.netKest, 0);
});
