/* Dompet Keluarga — entrypoint (main.ts).
   Copies app/ and screenshots/ from this repository into the output
   directory and writes dossier.json there with buildDossier from
   vendor/makefun-frontend.ts. Node 22, standard library only.
   The output directory is MAKEFUN_OUTPUT_DIR when set, else /output.
   It never deletes the output directory itself: only the app/ and
   screenshots/ folders inside it are refreshed, so a second run over
   an existing output still produces identical bytes. */

import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const REPO_ROOT = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000
};

function copyTree(sourceDir: string, targetDir: string): number {
  mkdirSync(targetDir, { recursive: true });
  let copied = 0;
  for (const name of readdirSync(sourceDir)) {
    const source = join(sourceDir, name);
    const target = join(targetDir, name);
    if (statSync(source).isDirectory()) {
      copied += copyTree(source, target);
    } else {
      copyFileSync(source, target);
      copied += 1;
    }
  }
  return copied;
}

function refreshFolder(name: string): number {
  const source = join(REPO_ROOT, name);
  const target = join(OUTPUT_DIR, name);
  if (!existsSync(source) || !statSync(source).isDirectory()) {
    throw new Error("main.ts: missing directory " + name + " in " + REPO_ROOT);
  }
  if (existsSync(target)) {
    rmSync(target, { recursive: true, force: true });
  }
  return copyTree(source, target);
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const appFiles = refreshFolder("app");
  const shotFiles = refreshFolder("screenshots");
  if (!existsSync(join(OUTPUT_DIR, "app", "index.html"))) {
    throw new Error("main.ts: app/index.html missing after copy");
  }
  const dossier = buildDossier(OUTPUT_DIR, CAPS);
  writeFileSync(join(OUTPUT_DIR, "dossier.json"), dossier);
  console.log("copied " + appFiles + " app files and " + shotFiles
    + " screenshots; wrote " + join(OUTPUT_DIR, "dossier.json")
    + " (" + dossier.length + " bytes)");
}

main();
