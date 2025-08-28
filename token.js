import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";

const enc = new Tiktoken(o200k_base);

const userQuery = "Hey There, I am Suraj Singh";
const tokens = enc.encode(userQuery);

console.log({ tokens });

const inputToken = [25216, 3274, 11, 357, 939, 9568, 1255, 44807];

const decoded = enc.decode(inputToken);

console.log(decoded);

// function predictNextToken(token) {
//   //
// }

// while (true) {
//   const nextToken = predictNextToken(tokens);
//   if (nextToken === "END") break;
//   tokens.push(nextToken);
// }
