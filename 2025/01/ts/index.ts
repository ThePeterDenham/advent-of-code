import { getPassword } from "./get-password.ts";

const input = await Deno.readTextFile(new URL("../input.txt", import.meta.url));
const password = getPassword(input);

console.log(password);
