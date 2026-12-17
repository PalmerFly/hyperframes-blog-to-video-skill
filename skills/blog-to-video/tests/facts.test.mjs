import assert from "node:assert/strict";
import { test } from "node:test";
import { checkFacts } from "../scripts/facts.mjs";

const source = { title: "Costs", blocks: [{ text: "We spent 1,200 euros. It’s a “fair” price." }] };
const check = (scene) => checkFacts({ scenes: [scene] }, source);

test("accepts quotes and numbers from the post", () => {
  assert.deepEqual(check({ type: "quote", text: "It's a \"fair\" price." }), []);
  assert.deepEqual(check({ type: "stat", value: "1200", label: "euros" }), []);
});
test("stops a changed quote and a new number", () => {
  assert.equal(check({ type: "quote", text: "It's a great price." }).length, 1);
  assert.equal(check({ type: "stat", value: "1,300", label: "euros" }).length, 1);
});
