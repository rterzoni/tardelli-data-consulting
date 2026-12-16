// Resolves the "@/..." alias (jsconfig.json) to src/ for node:test, mirroring Vite's resolver for .js files.
import { existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const base = path.join(srcDir, specifier.slice(2));
    const candidate = [base, `${base}.js`].find((file) => existsSync(file) && !file.endsWith("/"));
    if (candidate) return nextResolve(pathToFileURL(candidate).href, context);
  }
  return nextResolve(specifier, context);
}
