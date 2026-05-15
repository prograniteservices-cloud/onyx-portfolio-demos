import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dataPath = join(root, "demo-kit", "portfolio-demo-data.js");
const appPath = join(root, "demo-kit", "portfolio-demo.js");
const cssPath = join(root, "demo-kit", "portfolio-demo.css");

const required = [dataPath, appPath, cssPath];
for (const file of required) {
  if (!existsSync(file)) {
    throw new Error(`Missing shared demo asset: ${file}`);
  }
}

const rootIndexPath = join(root, "index.html");
if (!existsSync(rootIndexPath)) {
  throw new Error("Missing root index.html for static deployment.");
}

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(readFileSync(dataPath, "utf8"), sandbox, { filename: dataPath });

const demos = sandbox.window.PORTFOLIO_DEMOS;
if (!Array.isArray(demos) || demos.length !== 20) {
  throw new Error(`Expected 20 demo records, found ${Array.isArray(demos) ? demos.length : "none"}.`);
}

const ids = new Set();
for (const demo of demos) {
  ids.add(demo.id);
  const projectDir = join(root, demo.slug);
  const indexPath = join(projectDir, "index.html");
  const readmePath = join(projectDir, "README.md");
  if (!existsSync(indexPath)) {
    throw new Error(`Missing index.html for ${demo.slug}`);
  }
  if (!existsSync(readmePath)) {
    throw new Error(`Missing README.md for ${demo.slug}`);
  }

  const html = readFileSync(indexPath, "utf8");
  if (!html.includes(`data-project="${demo.id}"`)) {
    throw new Error(`index.html for ${demo.slug} does not point at project ${demo.id}`);
  }
  if (!html.includes("../demo-kit/portfolio-demo.css") || !html.includes("../demo-kit/portfolio-demo.js")) {
    throw new Error(`index.html for ${demo.slug} is missing shared demo assets`);
  }
}

if (ids.size !== 20) {
  throw new Error("Demo project IDs must be unique.");
}

const rootIndex = readFileSync(rootIndexPath, "utf8");
for (const demo of demos) {
  if (!rootIndex.includes(`${demo.slug}/index.html`)) {
    throw new Error(`Root index is missing a link to ${demo.slug}`);
  }
}

console.log("Static demo validation passed for 20 projects.");
