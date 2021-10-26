import fs from "fs";
import path from "path";

let logStream = null;

export function initLogger(logFilePath) {
  if (!logFilePath) {
    return;
  }

  const resolved = path.resolve(process.cwd(), logFilePath);
  logStream = fs.createWriteStream(resolved, { flags: "a" });
}

export function logLine(line) {
  if (!logStream) {
    return;
  }

  logStream.write(line + "\n");
}

