#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const pkgPath = path.join(root, "package.json");

if (!fs.existsSync(pkgPath)) {
  console.error("No package.json found in the current directory.");
  process.exitCode = 1;
} else {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  const relevant = Object.fromEntries(
    Object.entries(deps).filter(([name]) =>
      name === "react" ||
      name === "react-dom" ||
      name.startsWith("@astryxdesign/") ||
      name === "@stylexjs/stylex"
    )
  );

  console.log("Project:", pkg.name ?? "(unnamed)");
  console.log("Scripts:", Object.keys(pkg.scripts ?? {}).join(", ") || "(none)");
  console.log("Relevant dependencies:");
  console.log(JSON.stringify(relevant, null, 2));
}
