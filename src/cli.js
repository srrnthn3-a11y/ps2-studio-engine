#!/usr/bin/env node
import { validateProjectFile } from "./validate.js";

const [command, projectPath] = process.argv.slice(2);

function help() {
  console.log(`PS2 Studio Engine

Usage:
  ps2studio validate <project.json>

Commands:
  validate   Check project settings, scenes, and mandatory subtitles
`);
}

if (!command || command === "help" || command === "--help") {
  help();
  process.exit(0);
}

if (command !== "validate") {
  console.error(`Unknown command: ${command}`);
  help();
  process.exit(2);
}

if (!projectPath) {
  console.error("Missing project file path.");
  help();
  process.exit(2);
}

const result = validateProjectFile(projectPath);
if (result.errors.length > 0) {
  console.error(`Project validation failed: ${result.filePath}`);
  for (const error of result.errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Project valid: ${result.filePath}`);
console.log("Mandatory subtitle checks passed.");
