import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert/equals";

import { RING } from "./constants.ts";
import { normalise } from "./normalise.ts";

describe("normalise", () => {
  const cases = [
    {
      number: 101,
      ring: 100,
      expected: 1,
    },
  ] satisfies Array<{ number: number; ring: typeof RING; expected: number }>;

  for (const { number, ring, expected } of cases) {
    it(`should return ${expected} when ring is ${ring} and number is ${number}`, () => {
      assertEquals(normalise(number, ring), expected);
    });
  }
});
