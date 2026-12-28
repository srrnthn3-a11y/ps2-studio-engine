#!/usr/bin/env node
import fs from "node:fs";
import { validateProjectFile } from "./validate.js";
import { writePreview } from "./preview.js";

const [command, projectPath] = process.argv.slice(2);

function help() {
  console.log(`PS2 Studio Engine

Usage:
  ps2studio validate <project.json>
  ps2studio preview <project.json> [output.svg]

Commands:
  validate   Check project settings, scenes, and mandatory subtitles
  preview    Create a dependency-free SVG scene preview
`);
}

if (!command || command === "help" || command === "--help") {
  help();
  process.exit(0);
}

if (command === "preview") {
  if (!projectPath) {
    console.error("Missing project file path.");
    help();
    process.exit(2);
  }
  const result = validateProjectFile(projectPath);
  if (result.errors.length > 0) {
    console.error("Cannot preview an invalid project:");
    for (const error of result.errors) console.error(`- ${error}`);
    process.exit(1);
  }
  const project = JSON.parse(fs.readFileSync(result.filePath, "utf8"));
  const outputPath = process.argv[4] ?? "./.output/preview.svg";
  console.log(`Preview created: ${writePreview(project, outputPath)}`);
  console.log("Open the SVG in a browser to inspect the first scene.");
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
