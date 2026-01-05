import { moveDial } from "./move-dial.ts";
import { parseLine } from "./parse-line.ts";

export function getPassword(
  input: string,
  start: number,
  ring: number,
): number {
  let position = start;
  let password = 0;

  for (const line of input.trim().split(/\r?\n/)) {
    if (!line) continue;
    const result = moveDial(position, parseLine(line), ring);

    position = result.position;
    password += result.zeroCrossings;
  }

  return password;
}
