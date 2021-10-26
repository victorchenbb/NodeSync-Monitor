#!/usr/bin/env node

import { loadConfig } from "./config.js";
import { startMonitor } from "./monitor.js";
import { initLogger } from "./logger.js";

function main() {
  const configPath = process.argv[2];

  let config;
  try {
    config = loadConfig(configPath);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
    return;
  }

  console.log("NodeSync Monitor");
  console.log("----------------");
  console.log(
    `Watching ${config.nodes.length} node(s) against reference "${config.reference.name}"`
  );

  const logFile = process.env.NODESYNC_LOG || null;
  if (logFile) {
    initLogger(logFile);
  }

  startMonitor(config);
}

main();
