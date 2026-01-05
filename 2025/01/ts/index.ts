import { getPassword } from "./get-password.ts";
import { RING, START } from "./constants.ts";

const input = await Deno.readTextFile(new URL("../input.txt", import.meta.url));
const password = getPassword(input, START, RING);

console.log(password);
