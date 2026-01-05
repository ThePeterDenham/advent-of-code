import { describe, it } from "@std/testing/bdd";
import { assertEquals } from "@std/assert/equals";
import { RING, START } from "./constants.ts";
import { getPassword } from "./get-password.ts";

describe("getPassword", () => {
  const cases = [
    {
      input: "",
      expected: 0,
    },
    {
      input: "L1\nR1",
      expected: 0,
    },
    {
      input: "L50",
      expected: 1,
    },
    {
      input: "L50\nR100",
      expected: 2,
    },
  ];

  for (const { input, expected } of cases) {
    it(`should return ${expected} when input is "${input}"`, () => {
      assertEquals(getPassword(input, START, RING), expected);
    });
  }
});
