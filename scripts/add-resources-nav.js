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

function prefixFor(file) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (rel === "index.html") return "";
  const depth = rel.split("/").length - 1;
  return "../".repeat(depth);
}

let updated = 0;
for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join("/");
  if (rel === "reset-password/index.html" || rel.startsWith("resources/")) continue;
  let html = fs.readFileSync(file, "utf8");
  if (html.includes(">Resources</a>")) continue;
  const prefix = prefixFor(file);
  const blogHref = `${prefix}blog/index.html`;
  const resourcesHref = `${prefix}resources/index.html`;

  html = html.replace(
    `<li><a href="${blogHref}">Blog</a></li>`,
    `<li><a href="${blogHref}">Blog</a></li>\n      <li><a href="${resourcesHref}">Resources</a></li>`,
  );
  html = html.replace(
    `<li><a href="${blogHref}" aria-current="page">Blog</a></li>`,
    `<li><a href="${blogHref}" aria-current="page">Blog</a></li>\n      <li><a href="${resourcesHref}">Resources</a></li>`,
  );
  html = html.replace(
    `<a href="${blogHref}">Blog</a>\n    <a href="${prefix}faq/index.html">FAQ</a>`,
    `<a href="${blogHref}">Blog</a>\n    <a href="${resourcesHref}">Resources</a>\n    <a href="${prefix}faq/index.html">FAQ</a>`,
  );
  html = html.replace(
    `<a href="${blogHref}" aria-current="page">Blog</a>\n    <a href="${prefix}faq/index.html">FAQ</a>`,
    `<a href="${blogHref}" aria-current="page">Blog</a>\n    <a href="${resourcesHref}">Resources</a>\n    <a href="${prefix}faq/index.html">FAQ</a>`,
  );
  html = html.replace(
    `<div><h4>Explore</h4><ul><li><a href="${blogHref}">Blog</a></li>`,
    `<div><h4>Explore</h4><ul><li><a href="${resourcesHref}">Resources</a></li><li><a href="${blogHref}">Blog</a></li>`,
  );

  fs.writeFileSync(file, html);
  updated += 1;
}

console.log("Updated chrome on", updated, "pages");
