import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = (f) => JSON.parse(readFileSync("src/" + f + ".json"));
const cuts = read("cuts"),
  { frames } = read("config");
assert.equal(cuts[0].at, 0);
for (const [i, c] of cuts.entries()) {
  const duration = (cuts[i + 1]?.at ?? frames) - c.at;
  assert(Number.isInteger(c.at) && duration > 10);
  assert(
    c.words.length <= 3 &&
      c.words.length === c.beats.length &&
      c.beats[0] === 0,
  );
  assert(
    c.beats.every(
      (v, j) =>
        Number.isInteger(v) &&
        v < duration - 4 &&
        (j === 0 || v > c.beats[j - 1]),
    ),
  );
  assert(c.layout >= 0 && c.layout <= 4);
}
assert(read("levels").every((x) => x >= 0 && x <= 1));
console.log(cuts.length, "cuts OK");
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
const bundled = await build({
  entryPoints: ["src/stage.ts"],
  bundle: true,
  write: false,
  platform: "node",
  format: "cjs",
});
const mod = { exports: {} };
new Function("module", "exports", "require", bundled.outputFiles[0].text)(
  mod,
  mod.exports,
  createRequire(import.meta.url),
);
function signature(f) {
  const hash = createHash("sha256");
  const record = (...args) => {
    assert(!args.some((x) => typeof x === "number" && !Number.isFinite(x)));
    hash.update(JSON.stringify(args));
  };
  const ctx = new Proxy(
    {},
    {
      get: (_, name) =>
        name === "globalAlpha"
          ? 1
          : (...args) => {
              record(name, ...args);
              if (name === "measureText") return { width: args[0].length * 77 };
              if (name === "createRadialGradient")
                return { addColorStop: record };
            },
      set: (_, name, v) => {
        record(name, v);
        return true;
      },
    },
  );
  mod.exports.draw(ctx, f);
  return hash.digest("hex");
}
const indices = cuts.flatMap((c) => [c.at, c.at + 8]).concat(framesEnd());
function framesEnd() {
  return [frames - 1];
}
const expected = indices.map(signature);
assert.deepEqual(indices.reverse().map(signature), expected.reverse());
console.log("Frame order independent:", indices.length);
