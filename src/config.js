import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function loadConfig(configPathFromCli) {
  const configPath = configPathFromCli
    ? path.resolve(process.cwd(), configPathFromCli)
    : path.resolve(__dirname, "..", "nodes.json");

  if (!fs.existsSync(configPath)) {
    const examplePath = path.resolve(__dirname, "..", "nodes.example.json");
    const relativeExample = path.relative(process.cwd(), examplePath);
    throw new Error(
      `Config file not found at ${configPath}. You can copy ${relativeExample} as a starting point.`
    );
  }

  const raw = fs.readFileSync(configPath, "utf8");
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Failed to parse config JSON: ${err.message}`);
  }

  if (!parsed.reference || !parsed.nodes || !Array.isArray(parsed.nodes)) {
    throw new Error("Config must contain 'reference' and a 'nodes' array.");
  }

  return {
    reference: parsed.reference,
    nodes: parsed.nodes,
    pollIntervalSeconds: parsed.pollIntervalSeconds || 30,
    maxLagBlocks: parsed.maxLagBlocks || 10,
  };
}

