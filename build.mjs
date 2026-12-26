// Build script: compiles the React app and Tailwind CSS, then inlines both into a
// single self-contained index.html that GitHub Pages serves as-is.
//
//   npm install
//   npm run build      ->  dist/index.html
//
import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
execSync("npx @tailwindcss/cli -i index.css -o dist/app.css --minify", { stdio: "inherit" });
execSync(
  "npx esbuild main.jsx --bundle --minify --format=iife --jsx=automatic --loader:.jsx=jsx --define:process.env.NODE_ENV='\"production\"' --outfile=dist/app.js",
  { stdio: "inherit" }
);

// Project screenshots (work-*.webp) are inlined as data URLs, so the built page
// makes no image requests at all.
const imgs = {};
for (const f of readdirSync(".")) {
  if (!/^work-.*\.(webp|png|jpg)$/.test(f)) continue;
  const mime = f.endsWith(".webp") ? "webp" : f.endsWith(".png") ? "png" : "jpeg";
  imgs[f] = "data:image/" + mime + ";base64," + readFileSync(f).toString("base64");
}

const css = readFileSync("dist/app.css", "utf8");
const js = readFileSync("dist/app.js", "utf8");
const html = readFileSync("template.html", "utf8")
  .replace("/*CSS*/", () => css)
  .replace("/*JS*/", () => "window.__IMG=" + JSON.stringify(imgs) + ";" + js);
writeFileSync("dist/index.html", html);
for (const f of Object.keys(imgs)) copyFileSync(f, "dist/" + f);
console.log("built", (html.length / 1024).toFixed(1) + " KB html");
