import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert/equals";
import { RING } from "./constants.ts";
import type { MoveResult, Step } from "./types.ts";
import { moveDial } from "./move-dial.ts";

describe("moveDial", () => {
  const cases = [
    {
      position: 50,
      step: { direction: "R", amount: 50 },
      expected: { position: 0, zeroCrossings: 1 },
    },
    {
      position: 50,
      step: { direction: "L", amount: 50 },
      expected: { position: 0, zeroCrossings: 1 },
    },
    {
      position: 99,
      step: { direction: "R", amount: 1 },
      expected: { position: 0, zeroCrossings: 1 },
    },
    {
      position: 0,
      step: { direction: "L", amount: 1 },
      expected: { position: 99, zeroCrossings: 0 },
    },
    {
      position: 10,
      step: { direction: "R", amount: 100 },
      expected: { position: 10, zeroCrossings: 1 },
    },
    {
      position: 10,
      step: { direction: "R", amount: 250 },
      expected: { position: 60, zeroCrossings: 2 },
    },
    {
      position: 80,
      step: { direction: "R", amount: 50 },
      expected: { position: 30, zeroCrossings: 1 },
    },
  ] satisfies Array<
    { position: number; step: Step; expected: MoveResult }
  >;

  for (const { position, step, expected } of cases) {
    it(`should return ${position} when direction is ${step.direction} and amount is ${step.amount}`, () => {
      assertEquals(moveDial(position, step, RING), expected);
    });
  }
});
