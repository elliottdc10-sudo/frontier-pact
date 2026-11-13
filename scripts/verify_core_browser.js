#!/usr/bin/env node
"use strict";

// Runs the extracted TypeScript core through its real Vite browser adapter in headless Chromium.
// Uses only the browser binary and npm toolchain already present on the CI runner.

const { spawn, spawnSync } = require("node:child_process");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const fs = require("node:fs");

const root = path.resolve(__dirname, "..");
const candidates = ["google-chrome", "chromium", "chromium-browser", "google-chrome-stable"];
let browser = null;

for (const candidate of candidates) {
  const probe = spawnSync("sh", ["-lc", "command -v " + candidate], { encoding: "utf8" });
  if (probe.status === 0 && probe.stdout.trim()) {
    browser = probe.stdout.trim();
    break;
  }
}

if (!browser) {
  process.stdout.write("SKIP: No Chrome/Chromium binary is installed on this runner.\n");
  process.exit(0);
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function probeServer(url) {
  return new Promise((resolve) => {
    const request = http.get(url, (response) => {
      response.resume();
      resolve(response.statusCode === 200);
    });
    request.setTimeout(500, () => {
      request.destroy();
      resolve(false);
    });
    request.on("error", () => resolve(false));
  });
}

async function main() {
  const port = 4187;
  const url = `http://127.0.0.1:${port}/core-preview.html?smoke=1`;
  const server = spawn("npm", [
    "run", "dev", "--", "--host", "127.0.0.1", "--port", String(port), "--strictPort",
  ], {
    cwd: root,
    stdio: "ignore",
    env: { ...process.env, BROWSER: "none" },
  });
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "vorava-core-browser-"));
  const profile = path.join(tempDir, "chrome-profile");

  try {
    let ready = false;
    for (let attempt = 0; attempt < 80; attempt += 1) {
      if (server.exitCode !== null) throw new Error("Vite dev server exited before becoming ready.");
      ready = await probeServer(url);
      if (ready) break;
      await wait(250);
    }
    if (!ready) throw new Error("Vite dev server did not become ready.");

    const run = spawnSync(browser, [
      "--headless", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage",
      "--disable-background-networking", "--disable-extensions", "--disable-remote-fonts",
      "--no-first-run", "--no-default-browser-check", "--disable-popup-blocking",
      "--user-data-dir=" + profile,
      "--virtual-time-budget=500", "--dump-dom", url,
    ], { encoding: "utf8", timeout: 30000, maxBuffer: 8 * 1024 * 1024 });

    if (run.error) throw run.error;
    if (run.status !== 0) {
      process.stderr.write(run.stderr || "");
      throw new Error("Headless browser exited with status " + run.status);
    }

    const status = (run.stdout.match(/data-core-smoke="([^"]+)"/) || [])[1];
    const results = (run.stdout.match(/data-core-smoke-results="([^"]+)"/) || [])[1];
    if (status !== "pass") {
      throw new Error("Core browser integration check failed. status=" + status +
        " results=" + (results || "missing"));
    }

    const decoded = decodeURIComponent(results || "%7B%7D");
    process.stdout.write("PASS: Extracted TypeScript core works through its browser adapter.\n");
    process.stdout.write("CORE BROWSER TRACE " + decoded + "\n");
  } finally {
    server.kill("SIGTERM");
    await wait(150);
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

main().catch((error) => {
  process.stderr.write(String(error && error.stack || error) + "\n");
  process.exitCode = 1;
});
