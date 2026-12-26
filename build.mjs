import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
execSync("npx @tailwindcss/cli -i src/index.css -o dist/app.css --minify", { stdio: "inherit" });
execSync("npx esbuild src/main.jsx --bundle --minify --format=iife --jsx=automatic --loader:.jsx=jsx --define:process.env.NODE_ENV='\"production\"' --outfile=dist/app.js", { stdio: "inherit" });

import { existsSync } from "node:fs";
const imgs = {};
for (const f of readdirSync("img")) {
  if (f.endsWith(".webp") || f.endsWith(".png") || f.endsWith(".jpg")) {
    imgs[f] = "data:image/" + (f.endsWith(".webp") ? "webp" : f.endsWith(".png") ? "png" : "jpeg") + ";base64," + readFileSync("img/" + f).toString("base64");
  }
}
const css = readFileSync("dist/app.css", "utf8");
const js = readFileSync("dist/app.js", "utf8");
const html = readFileSync("template.html", "utf8")
  .replace("/*CSS*/", () => css)
  .replace("/*JS*/", () => "window.__IMG=" + JSON.stringify(imgs) + ";" + js);
writeFileSync("dist/index.html", html);
for (const f of readdirSync("img")) copyFileSync(`img/${f}`, `dist/${f}`);
console.log("built", (html.length / 1024).toFixed(1) + " KB html");
