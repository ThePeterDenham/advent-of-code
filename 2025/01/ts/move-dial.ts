import { RING } from "./types.ts";
import type { Step } from "./types.ts";
import { normalise } from "./normalise.ts";

export function moveDial(
  position: number,
  { direction, amount }: Step,
): number {
  const a = normalise(amount, RING);
  if (direction === "R") return (position + a) % RING;
  return (position - a + RING) % RING;
}
