import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { cityBaselines, getCityBaseline, monthlyBudget, compareCities } from '../src/index.mjs';

test('monthlyBudget matches ThaiVisa 30-day average and category shares', () => {
  const res = monthlyBudget({ rent: 24000, utilities_internet: 3500, food: 15000, transport: 4000, other: 8000 });
  assert.equal(res.monthlyTotalThb, 54500);
  assert.equal(res.dailyAverage30Thb, 1816.67);
  assert.equal(res.annualTotalThb, 654000);
  assert.equal(res.shares.rent, 44);
});

test('blank items count as zero and negative values are rejected', () => {
  assert.equal(monthlyBudget({}).monthlyTotalThb, 0);
  assert.throws(() => monthlyBudget({ rent: -1 }), RangeError);
});

test('compareCities compares Bangkok vs Chiang Mai accurately', () => {
  const cmp = compareCities('bangkok', 'chiang-mai', 'standard');
  assert.equal(cmp.cityA.monthly_total_thb, 54500);
  assert.equal(cmp.cityB.monthly_total_thb, 38800);
  assert.equal(cmp.monthlyDiffThb, 15700);
  assert.equal(cmp.annualDiffThb, 188400);
});

test('18 city baseline profiles match data/cities.json', () => {
  const json = JSON.parse(fs.readFileSync(new URL('../data/cities.json', import.meta.url), 'utf8'));
  assert.equal(cityBaselines.length, 18);
  assert.equal(json.records.length, 18);
  assert.equal(getCityBaseline('phuket', 'comfort')?.monthly_total_thb, 107500);
  assert.equal(getCityBaseline('unknown'), null);
});
