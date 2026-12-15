#!/usr/bin/env bash
# Run from a checkout of the studio branch. Never enable global trust for hooks.
set -eu
cd "$(dirname "$0")/.."
npx -y skills@1.11.0 install --frozen-lockfile -a codex
if [ ! -s .agents/skills/impeccable/SKILL.md ]; then
  npx -y impeccable@4.13.16 install --providers=codex --project -y
fi
npx -y skills@1.11.0 list -a codex --json | node -e '
const fs = require("node:fs");
const entries = JSON.parse(fs.readFileSync(0, "utf8"));
const targets = [...Object.keys(require("./skills-lock.json").skills), "impeccable"];
const installed = new Set(entries.filter(x => x.scope === "project" && x.agents.includes("Codex")).map(x => x.name));
const missing = targets.filter(name => !installed.has(name));
if (missing.length) throw new Error("Missing: " + missing.join(", "));
console.log("Verified " + targets.length + " external skills for Codex");
'
