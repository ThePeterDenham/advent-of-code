import type { MoveResult, Step } from "./types.ts";
import { normalise } from "./normalise.ts";

export function moveDial(
  position: number,
  { direction, amount }: Step,
  ring: number,
): MoveResult {
  const fullTurns = Math.floor(amount / ring);
  const remainder = amount % ring;

  let zeroCrossings = fullTurns;

  if (remainder > 0) {
    const distanceToZero = direction === "R"
      ? ((ring - position) % ring)
      : position;
    if (remainder >= distanceToZero && distanceToZero !== 0) {
      zeroCrossings++;
    }
  }

  const finalPosition = direction === "R"
    ? normalise(position + 1 * amount, ring)
    : normalise(position + -1 * amount, ring);

  return {
    position: finalPosition,
    zeroCrossings,
  };
}
