const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const pages = [
  "/",
  "/resources",
  "/resources/makeup-inventory-template",
  "/resources/makeup-usage-tracker",
  "/resources/beauty-wishlist-template",
  "/resources/self-care-planner",
  "/blog/vision-board-ideas",
  "/makeup-tracker",
  "/beauty-organizer",
  "/beauty-wishlist",
  "/self-care-routines",
  "/vision-boards",
  "/blog/how-to-organize-makeup",
  "/blog/create-beauty-wishlist",
  "/blog/morning-self-care-routine",
  "/blog/how-to-create-a-vision-board",
  "/privacy",
  "/cookies",
  "/reset-password",
  "/sitemap.xml",
  "/robots.txt",
];

const files = [
  "/resources/makeup-inventory-template.pdf",
  "/resources/makeup-inventory-template.csv",
  "/resources/makeup-usage-tracker.pdf",
  "/resources/makeup-usage-tracker.csv",
  "/resources/beauty-wishlist-template.pdf",
  "/resources/beauty-wishlist-template.csv",
  "/resources/self-care-planner.pdf",
  "/resources/vision-board-2027-checklist.pdf",
];

function get(urlPath) {
  return new Promise((resolve, reject) => {
    http
      .get({ hostname: "127.0.0.1", port: 4173, path: urlPath }, (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode,
            type: res.headers["content-type"] || "",
            body: Buffer.concat(chunks),
          }),
        );
      })
      .on("error", reject);
  });
}

(async () => {
  const report = [];
  for (const page of pages) {
    const res = await get(page);
    const html = res.body.toString("utf8");
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] || "";
    const canonical = html.match(/rel="canonical" href="([^"]*)"/)?.[1] || "";
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "") || "";
    const resourcesNav = html.includes(">Resources</a>");
    const jsonld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    report.push({
      page,
      status: res.status,
      title,
      canonical,
      h1,
      resourcesNav: page === "/reset-password" ? !resourcesNav : resourcesNav || page.endsWith(".xml") || page.endsWith(".txt"),
      jsonld: jsonld.length,
    });
    if (res.status !== 200) throw new Error(`${page} returned ${res.status}`);
  }

  for (const file of files) {
    const res = await get(file);
    const local = fs.readFileSync(path.join(process.cwd(), "public", file));
    if (res.status !== 200) throw new Error(`${file} returned ${res.status}`);
    if (!res.body.equals(local)) throw new Error(`${file} body mismatch`);
    report.push({ file, status: res.status, type: res.type, bytes: res.body.length });
  }

  const sitemap = (await get("/sitemap.xml")).body.toString("utf8");
  for (const loc of [
    "https://www.sovellique.com/resources",
    "https://www.sovellique.com/resources/makeup-inventory-template",
    "https://www.sovellique.com/resources/makeup-usage-tracker",
    "https://www.sovellique.com/resources/beauty-wishlist-template",
    "https://www.sovellique.com/resources/self-care-planner",
  ]) {
    if (!sitemap.includes(`<loc>${loc}</loc>`)) throw new Error(`sitemap missing ${loc}`);
  }
  if (sitemap.includes("reset-password")) throw new Error("sitemap includes reset-password");

  const inventory = (await get("/resources/makeup-inventory-template")).body.toString("utf8");
  if (!inventory.includes("https://www.sovellique.com/resources/makeup-inventory-template")) {
    throw new Error("inventory canonical missing");
  }
  if (!inventory.includes("Download PDF") || !inventory.includes("/resources/makeup-inventory-template.pdf")) {
    throw new Error("inventory download missing");
  }
  if (!inventory.includes("DigitalDocument")) throw new Error("inventory JSON-LD missing");

  const hub = (await get("/resources")).body.toString("utf8");
  if (!hub.includes("CollectionPage")) throw new Error("hub JSON-LD missing");

  const article = (await get("/blog/vision-board-ideas")).body.toString("utf8");
  if (!article.includes("/resources/vision-board-2027-checklist.pdf")) throw new Error("article checklist missing");
  if (!article.includes("Vision board ideas for 2027")) throw new Error("article H1 changed");

  const reset = (await get("/reset-password")).body.toString("utf8");
  if (reset.includes(">Resources</a>")) throw new Error("reset-password gained Resources nav");

  console.log(JSON.stringify(report, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
