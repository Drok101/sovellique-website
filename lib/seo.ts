import fs from "node:fs";
import path from "node:path";

export const SITE = "https://www.sovellique.com";

export function absoluteUrl(route: string) {
  if (route === "/" || route === "") return SITE;
  return `${SITE}${route.startsWith("/") ? route : `/${route}`}`;
}

export function contentFile(route: string) {
  return route === "/" ? "index.html" : `${route.replace(/^\//, "")}/index.html`;
}

export function pageDateModified(route: string) {
  const file = path.join(process.cwd(), "content", contentFile(route));
  if (!fs.existsSync(file)) return undefined;
  const html = fs.readFileSync(file, "utf8");
  return html.match(/<meta name="dateModified" content="(\d{4}-\d{2}-\d{2})"/)?.[1];
}

export function contentRoutes() {
  const root = path.join(process.cwd(), "content");
  const routes: string[] = [];

  function walk(dir: string) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === "index.html") {
        const rel = path.relative(root, full).split(path.sep).join("/");
        const route = rel.replace(/\/index\.html$/, "").replace(/^index\.html$/, "");
        if (route !== "reset-password") routes.push(route ? `/${route}` : "/");
      }
    }
  }

  walk(root);
  return routes.sort((a, b) => a.localeCompare(b));
}

export function imageDimensions(filePath: string) {
  const buf = fs.readFileSync(filePath);
  if (buf.length >= 24 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const format = buf.toString("ascii", 12, 16);
    if (format === "VP8X" && buf.length >= 30) {
      return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    }
    if (format === "VP8 " && buf.length >= 30) {
      return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    }
    if (format === "VP8L" && buf.length >= 25) {
      const bits = buf.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  if (buf.length >= 24 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  return null;
}
