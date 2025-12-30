import { RING } from "./constants.ts";
import type { MoveResult, Step } from "./types.ts";
import { normalise } from "./normalise.ts";

export function moveDial(
  position: number,
  { direction, amount }: Step,
): MoveResult {
  const fullTurns = Math.floor(amount / RING);
  const remainder = amount % RING;

  let zeroCrossings = fullTurns;

  if (remainder > 0) {
    const distanceToZero = direction === "R"
      ? ((RING - position) % RING)
      : position;
    if (remainder >= distanceToZero && distanceToZero !== 0) {
      zeroCrossings++;
    }
  }

  const finalPosition = direction === "R"
    ? normalise(position + 1 * amount, RING)
    : normalise(position + -1 * amount, RING);

  return {
    position: finalPosition,
    zeroCrossings,
  };
}
