const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..", "content");

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (entry.name === "index.html") files.push(full);
  }
  return files;
}

let fixed = 0;
for (const file of walk(ROOT)) {
  let html = fs.readFileSync(file, "utf8");
  const next = html.replace(
    /(<li><a href="([^"]*resources\/index\.html)">Resources<\/a><\/li><li><a href="[^"]*blog\/index\.html">Blog<\/a><\/li>\s*)<li><a href="\2">Resources<\/a><\/li>/g,
    "$1",
  );
  if (next !== html) {
    fs.writeFileSync(file, next);
    fixed += 1;
  }
}
console.log("Fixed duplicate footer Resources on", fixed, "pages");
