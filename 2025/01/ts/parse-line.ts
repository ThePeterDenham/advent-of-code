import type { Direction, Step } from "./types.ts";

export function parseLine(line: string): Step {
  const direction = line[0] as Direction;
  const amount = Number(line.slice(1));

  return { direction, amount };
}
