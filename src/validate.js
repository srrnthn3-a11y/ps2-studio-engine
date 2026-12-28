import fs from "node:fs";
import path from "node:path";

const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);

export function validateProject(project) {
  const errors = [];

  if (!isObject(project)) {
    return ["Project must be a JSON object."];
  }

  if (project.version !== 1) errors.push("version must be 1.");
  if (typeof project.name !== "string" || !project.name.trim()) errors.push("name must be a non-empty string.");

  const output = project.output;
  if (!isObject(output)) {
    errors.push("output must be an object.");
  } else {
    if (!Number.isInteger(output.width) || output.width < 2) errors.push("output.width must be an even integer greater than 0.");
    if (!Number.isInteger(output.height) || output.height < 2) errors.push("output.height must be an even integer greater than 0.");
    if (Number.isInteger(output.width) && output.width % 2 !== 0) errors.push("output.width must be even for video encoding.");
    if (Number.isInteger(output.height) && output.height % 2 !== 0) errors.push("output.height must be even for video encoding.");
    if (!Number.isFinite(output.fps) || output.fps <= 0) errors.push("output.fps must be a positive number.");
    if (!Number.isFinite(output.duration) || output.duration <= 0) errors.push("output.duration must be a positive number.");
    if (Number.isInteger(output.width) && Number.isInteger(output.height) && output.width >= output.height) {
      errors.push("The MVP output must be portrait (height greater than width).");
    }
  }

  if (!isObject(project.style) || project.style.profile !== "ps2") {
    errors.push('style.profile must be "ps2".');
  }

  if (!Array.isArray(project.scenes) || project.scenes.length === 0) {
    errors.push("scenes must contain at least one scene.");
  } else {
    let sceneDuration = 0;
    const ids = new Set();
    project.scenes.forEach((scene, index) => {
      if (!isObject(scene)) {
        errors.push(`scenes[${index}] must be an object.`);
        return;
      }
      if (typeof scene.id !== "string" || !scene.id.trim()) errors.push(`scenes[${index}].id must be a non-empty string.`);
      if (ids.has(scene.id)) errors.push(`Scene id "${scene.id}" is duplicated.`);
      ids.add(scene.id);
      if (!Number.isFinite(scene.duration) || scene.duration <= 0) {
        errors.push(`scenes[${index}].duration must be a positive number.`);
      } else {
        sceneDuration += scene.duration;
      }
    });
    if (Number.isFinite(output?.duration) && Math.abs(sceneDuration - output.duration) > 0.001) {
      errors.push("The sum of scene durations must equal output.duration.");
    }
  }

  if (!Array.isArray(project.subtitles) || project.subtitles.length === 0) {
    errors.push("subtitles are mandatory: add at least one timed subtitle segment.");
  } else {
    let previousStart = -1;
    project.subtitles.forEach((caption, index) => {
      if (!isObject(caption)) {
        errors.push(`subtitles[${index}] must be an object.`);
        return;
      }
      if (typeof caption.text !== "string" || !caption.text.trim()) errors.push(`subtitles[${index}].text must not be empty.`);
      if (!Number.isFinite(caption.start) || caption.start < 0) errors.push(`subtitles[${index}].start must be a non-negative number.`);
      if (!Number.isFinite(caption.end) || !Number.isFinite(caption.start) || caption.end <= caption.start) {
        errors.push(`subtitles[${index}].end must be greater than start.`);
      }
      if (Number.isFinite(caption.start) && caption.start < previousStart) {
        errors.push("Subtitle segments must be ordered by start time.");
      }
      if (Number.isFinite(caption.start)) previousStart = caption.start;
      if (Number.isFinite(caption.end) && Number.isFinite(output?.duration) && caption.end > output.duration) {
        errors.push(`subtitles[${index}] ends after the video duration.`);
      }
      if (typeof caption.text === "string" && caption.text.length > 90) {
        errors.push(`subtitles[${index}] is too long; split it into shorter readable segments (90 characters maximum).`);
      }
    });
  }

  return errors;
}

export function validateProjectFile(filePath) {
  const absolutePath = path.resolve(filePath);
  let project;
  try {
    project = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch (error) {
    return {
      filePath: absolutePath,
      errors: [`Could not read valid JSON: ${error.message}`]
    };
  }

  return {
    filePath: absolutePath,
    errors: validateProject(project)
  };
}
