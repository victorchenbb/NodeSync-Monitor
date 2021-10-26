import { getJson } from "./httpClient.js";
import { logLine } from "./logger.js";

async function fetchHeight(endpoint) {
  if (endpoint.type === "mock") {
    return null;
  }

  const data = await getJson(endpoint.url);

  if (data && typeof data.height === "number") {
    return data.height;
  }

  return null;
}

export async function pollOnce(config) {
  const [referenceHeight, nodeHeights] = await Promise.all([
    fetchHeight(config.reference),
    Promise.all(config.nodes.map((n) => fetchHeight(n))),
  ]);

  const now = new Date();
  const header = now.toISOString();

  console.log("");
  console.log(header);
  console.log("=".repeat(header.length));
  logLine(header);

  if (referenceHeight == null) {
    console.log("Reference height: (mock or unavailable)");
    logLine("Reference height: (mock or unavailable)");
  } else {
    const line = `Reference height: ${referenceHeight}`;
    console.log(line);
    logLine(line);
  }

  console.log("");
  console.log("Node               Height   Lag   Status");
  console.log("----------------------------------------");
  logLine("Node               Height   Lag   Status");
  logLine("----------------------------------------");

  config.nodes.forEach((node, index) => {
    const height = nodeHeights[index];
    let lag = "-";

    if (height != null && referenceHeight != null) {
      lag = String(referenceHeight - height);
    }

    const name = node.name.padEnd(18, " ").slice(0, 18);
    const heightLabel = height == null ? "?" : String(height);
    const lagLabel = referenceHeight == null ? "-" : lag;

    let status = "ok";
    if (referenceHeight != null && height != null) {
      const numericLag = referenceHeight - height;
      if (numericLag > config.maxLagBlocks) {
        status = "behind";
      }
    } else if (height == null) {
      status = "n/a";
    }

    const row =
      `${name} ${heightLabel.toString().padStart(7, " ")} ${lagLabel
        .toString()
        .padStart(5, " ")}   ${status}`;

    console.log(row);
    logLine(row);
  });
}

export function startMonitor(config) {
  (async () => {
    await pollOnce(config);

    const intervalMs = config.pollIntervalSeconds * 1000;
    setInterval(() => {
      pollOnce(config).catch((err) => {
        console.error("Poll failed:", err.message);
      });
    }, intervalMs);
  })().catch((err) => {
    console.error("Initial poll failed:", err.message);
  });
}
