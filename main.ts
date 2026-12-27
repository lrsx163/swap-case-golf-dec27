import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name).map((byte) =>
  (byte | 32) >= 97 && (byte | 32) <= 122 ? byte ^ 32 : byte
);
writeFileSync("/output/" + name.replace(".in", ".out"), data);
