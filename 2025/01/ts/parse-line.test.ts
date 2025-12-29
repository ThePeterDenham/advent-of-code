import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert/equals";

import { parseLine } from "./parse-line.ts";

describe("parseLine", () => {
  const cases = [
    { input: "L12", direction: "L", amount: 12 },
    { input: "R28", direction: "R", amount: 28 },
  ];

  for (const { input, direction, amount } of cases) {
    it(`${input} returns ${direction} and ${amount}`, () => {
      assertEquals(parseLine(input), { direction, amount });
    });
  }
});
