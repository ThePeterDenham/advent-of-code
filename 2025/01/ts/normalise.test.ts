import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert/equals";

import { RING } from "./constants.ts";
import { normalise } from "./normalise.ts";

describe("normalise", () => {
  const cases = [
    {
      amount: 101,
      ring: 100,
      expected: 1,
    },
  ] satisfies Array<{ amount: number; ring: typeof RING; expected: number }>;

  for (const { amount, ring, expected } of cases) {
    it(`should return ${expected} when ring is ${ring} and amount is ${amount}`, () => {
      assertEquals(normalise(amount, ring), expected);
    });
  }
});
