#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skill = path.join(root, "SKILL.md");
const index = path.join(root, "knowledge", "INDEX.md");
const required = [skill, index];

let failed = false;
for (const file of required) {
  if (!fs.existsSync(file)) {
    console.error("Missing:", path.relative(root, file));
    failed = true;
  }
}

if (!failed) {
  const indexText = fs.readFileSync(index, "utf8");
  const refs = [...indexText.matchAll(/`([^`]+\.md)`/g)].map((m) => m[1]);
  for (const ref of refs) {
    const target = path.join(root, "knowledge", ref);
    if (!fs.existsSync(target)) {
      console.error("Broken knowledge reference:", ref);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log("Skill entry point and knowledge references look good.");
