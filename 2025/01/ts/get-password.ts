import { moveDial } from "./move-dial.ts";
import { parseLine } from "./parse-line.ts";

export function getPassword(input: string): number {
  let position = 50;
  let password = 0;

  for (const line of input.trim().split(/\r?\n/)) {
    if (!line) continue;
    position = moveDial(position, parseLine(line));
    if (position === 0) password++;
  }

  return password;
}
