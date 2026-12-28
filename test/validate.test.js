import test from "node:test";
import assert from "node:assert/strict";
import { validateProject } from "../src/validate.js";

const validProject = {
  version: 1,
  name: "Test",
  output: { width: 720, height: 1280, fps: 30, duration: 2 },
  style: { profile: "ps2" },
  scenes: [{ id: "one", duration: 2 }],
  subtitles: [{ start: 0, end: 1, text: "Hello" }]
};

test("accepts a valid portrait project with subtitles", () => {
  assert.deepEqual(validateProject(validProject), []);
});

test("rejects a project without subtitles", () => {
  const project = { ...validProject, subtitles: [] };
  assert.ok(validateProject(project).some((error) => error.includes("subtitles are mandatory")));
});

test("rejects landscape output in the vertical MVP", () => {
  const project = {
    ...validProject,
    output: { ...validProject.output, width: 1280, height: 720 }
  };
  assert.ok(validateProject(project).some((error) => error.includes("portrait")));
});

test("rejects subtitle segments outside the video duration", () => {
  const project = {
    ...validProject,
    subtitles: [{ start: 1, end: 3, text: "Too late" }]
  };
  assert.ok(validateProject(project).some((error) => error.includes("after the video duration")));
});

test("rejects mismatched scene duration", () => {
  const project = {
    ...validProject,
    scenes: [{ id: "one", duration: 1 }]
  };
  assert.ok(validateProject(project).some((error) => error.includes("sum of scene durations")));
});
