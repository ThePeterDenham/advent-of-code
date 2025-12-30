import { RING } from "./constants.ts";

export function normalise(amount: number, ring = RING): number {
  return ((amount % ring) + ring) % ring;
}
