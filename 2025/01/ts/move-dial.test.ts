import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert/equals";

import type { MoveResult, Step } from "./types.ts";

import { moveDial } from "./move-dial.ts";

describe("moveDial", () => {
  const cases = [
    {
      name: "left wraps from 0 to 99",
      position: 0,
      step: { direction: "L", amount: 1 },
      expected: {
        position: 99,
        zeroCrossings: 0,
      },
    },
    {
      name: "right wraps from 99 to 0",
      position: 99,
      step: { direction: "R", amount: 1 },
      expected: {
        position: 0,
        zeroCrossings: 1,
      },
    },
  ] satisfies Array<
    { name: string; position: number; step: Step; expected: MoveResult }
  >;

  for (const { name, position, step, expected } of cases) {
    it(name, () => {
      assertEquals(moveDial(position, step), expected);
    });
  }
});
