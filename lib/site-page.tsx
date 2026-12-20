import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { absoluteUrl, imageDimensions } from "@/lib/seo";

const LOGO = absoluteUrl("/assets/img/logo.webp");
const dimensionCache = new Map<string, { width: number; height: number } | null>();

function readHtml(file: string) {
  return fs.readFileSync(path.join(process.cwd(), "content", file), "utf8");
}

function cleanHref(value: string) {
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith("#") || value.startsWith("/")) return value;

  const hashIndex = value.indexOf("#");
  const hash = hashIndex >= 0 ? value.slice(hashIndex) : "";
  let pathPart = hashIndex >= 0 ? value.slice(0, hashIndex) : value;

  if (pathPart.startsWith("/assets/")) return `${pathPart}${hash}`;

  const asset = pathPart.match(/^(?:(?:\.\.\/)+|\.\/)?assets\/(.+)$/);
  if (asset) return `/assets/${asset[1]}${hash}`;

  pathPart = pathPart.replace(/^(?:(?:\.\.\/)+|\.\/)/, "");
  if (pathPart === "" || pathPart === "index.html") return `/${hash}`;

  pathPart = pathPart.replace(/\/index\.html$/, "").replace(/\.html$/, "");
  return `/${pathPart}${hash}`;
}

function canonicalPath(href: string) {
  if (href === "/" || href === "") return "/";
  return href.replace(/\/$/, "") || "/";
}

function isArticle(file: string) {
  return file.startsWith("blog/") && file !== "blog/index.html";
}

function textOf(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function readingMinutes(html: string) {
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "";
  const lead = html.match(/<p class="lead">([\s\S]*?)<\/p>/)?.[1] ?? "";
  const prose = html.match(/<article class="prose">([\s\S]*?)<\/article>/)?.[1] ?? "";
  const words = `${textOf(h1)} ${textOf(lead)} ${textOf(prose)}`.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function dimensionsFor(src: string) {
  const clean = src.split("?")[0];
  if (!clean.startsWith("/assets/")) return null;
  if (dimensionCache.has(clean)) return dimensionCache.get(clean) ?? null;
  const filePath = path.join(process.cwd(), "public", clean.replace(/^\//, ""));
  const size = fs.existsSync(filePath) ? imageDimensions(filePath) : null;
  dimensionCache.set(clean, size);
  return size;
}

function enhanceImages(html: string) {
  const mainStart = html.search(/<main/i);
  const firstSectionEnd = html.search(/<\/section>/i);
  return html.replace(/<img\b([^>]*?)>/gi, (_tag, attrs: string, offset: number) => {
    const src = attrs.match(/\bsrc="([^"]*)"/)?.[1] ?? "";
    let next = attrs;
    const size = dimensionsFor(src.startsWith("/") ? src : cleanHref(src));
    if (size && !/\bwidth=/.test(next)) next += ` width="${size.width}"`;
    if (size && !/\bheight=/.test(next)) next += ` height="${size.height}"`;

    const eager = offset < mainStart || (firstSectionEnd >= 0 && offset < firstSectionEnd);
    if (!eager && !/\bloading=/.test(next)) next += ` loading="lazy"`;

    return `<img${next}>`;
  });
}

function jsonLd(file: string, html: string, canonical: string, description: string | undefined, image: string | undefined) {
  const blocks: object[] = [];
  if (file === "index.html") {
    blocks.push({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          name: "SOVELLIQUE",
          url: absoluteUrl("/"),
          logo: LOGO,
        },
        {
          "@type": "WebSite",
          name: "SOVELLIQUE",
          url: absoluteUrl("/"),
        },
        {
          "@type": "SoftwareApplication",
          name: "SOVELLIQUE",
          operatingSystem: "Android",
          description,
          url: absoluteUrl("/"),
        },
      ],
    });
  }

  if (file === "resources/index.html") {
    const items = [
      { name: "Makeup inventory template", url: absoluteUrl("/resources/makeup-inventory-template") },
      { name: "Makeup usage tracker", url: absoluteUrl("/resources/makeup-usage-tracker") },
      { name: "Beauty wishlist template", url: absoluteUrl("/resources/beauty-wishlist-template") },
      { name: "Self-care planner", url: absoluteUrl("/resources/self-care-planner") },
      { name: "2027 vision board planning checklist", url: absoluteUrl("/blog/vision-board-ideas") },
    ];
    blocks.push({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "Free resources"),
      description,
      url: canonical,
      isAccessibleForFree: true,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: item.url,
        })),
      },
    });
  }

  if (file.startsWith("resources/") && file !== "resources/index.html") {
    const downloads = [...html.matchAll(/href="(\/resources\/[^"]+\.(?:pdf|csv))"/g)].map((match) => match[1]);
    const unique = [...new Set(downloads)];
    blocks.push({
      "@context": "https://schema.org",
      "@type": "DigitalDocument",
      name: textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ""),
      description,
      url: canonical,
      isAccessibleForFree: true,
      publisher: {
        "@type": "Organization",
        name: "SOVELLIQUE",
        logo: { "@type": "ImageObject", url: LOGO },
      },
      encoding: unique.map((href) => ({
        "@type": "MediaObject",
        contentUrl: absoluteUrl(href),
        encodingFormat: href.endsWith(".csv") ? "text/csv" : "application/pdf",
      })),
    });
  }

  if (isArticle(file)) {
    const headline = textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "");
    const posting: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline,
      description,
      mainEntityOfPage: canonical,
      author: { "@type": "Organization", name: "SOVELLIQUE team" },
      publisher: {
        "@type": "Organization",
        name: "SOVELLIQUE",
        logo: { "@type": "ImageObject", url: LOGO },
      },
    };
    if (image) posting.image = image;
    const modified = html.match(/<meta name="dateModified" content="(\d{4}-\d{2}-\d{2})"/)?.[1];
    if (modified) posting.dateModified = modified;
    blocks.push(posting);
  }

  if (file === "blog/vision-board-ideas/index.html" && html.includes("/resources/vision-board-2027-checklist.pdf")) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "DigitalDocument",
      name: "2027 vision board planning checklist",
      description: "A free printable checklist for planning a 2027 vision board.",
      url: canonical,
      isAccessibleForFree: true,
      encodingFormat: "application/pdf",
      publisher: {
        "@type": "Organization",
        name: "SOVELLIQUE",
        logo: { "@type": "ImageObject", url: LOGO },
      },
      associatedMedia: {
        "@type": "MediaObject",
        contentUrl: absoluteUrl("/resources/vision-board-2027-checklist.pdf"),
        encodingFormat: "application/pdf",
      },
    });
  }

  const crumbs = html.match(/<nav class="crumbs"[\s\S]*?<\/nav>/)?.[0];
  if (crumbs) {
    const items: { name: string; url?: string }[] = [];
    const linkRe = /<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi;
    let match: RegExpExecArray | null;
    while ((match = linkRe.exec(crumbs))) {
      items.push({ name: textOf(match[2]), url: absoluteUrl(cleanHref(match[1])) });
    }
    const current = crumbs.match(/<span>([^<]*)<\/span>\s*<\/nav>/)?.[1];
    if (current) items.push({ name: textOf(current) });
    if (items.length > 1) {
      blocks.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          ...(item.url ? { item: item.url } : {}),
        })),
      });
    }
  }

  return blocks;
}

export function pageMetadata(file: string): Metadata {
  const html = readHtml(file);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "SOVELLIQUE";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "/";
  const ogTitle = html.match(/<meta property="og:title" content="([^"]*)"/)?.[1];
  const ogDescription = html.match(/<meta property="og:description" content="([^"]*)"/)?.[1];
  const ogImage = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
  const imagePath = ogImage ? cleanHref(ogImage) : undefined;
  const image = imagePath ? (imagePath.startsWith("http") ? imagePath : absoluteUrl(imagePath)) : undefined;
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1];
  const canonicalUrl = absoluteUrl(canonicalPath(canonical));
  const article = isArticle(file);

  return {
    title: { absolute: title },
    description,
    ...(robots ? { robots } : {}),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: canonicalUrl,
      type: article ? "article" : "website",
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: image ? [image] : undefined,
    },
  };
}

export function SitePage({ file }: { file: string }) {
  const html = readHtml(file);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canonical = absoluteUrl(canonicalPath(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "/"));
  const ogImage = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1];
  const imagePath = ogImage ? cleanHref(ogImage) : undefined;
  const image = imagePath ? absoluteUrl(imagePath) : undefined;
  let body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? "")
    .replace(/<script[\s\S]*?<\/script>/gi, (tag) => (/open-reset\.js/i.test(tag) ? tag : ""))
    .replace(/\s(href|src)=("|')([^"']+)\2/g, (_match, attr, quote, value) => {
      return ` ${attr}=${quote}${cleanHref(value)}${quote}`;
    });

  if (isArticle(file)) {
    body = body.replace(/\d+ min read/, `${readingMinutes(html)} min read`);
  }

  body = enhanceImages(body);
  const structured = jsonLd(file, html, canonical, description, image);

  return (
    <>
      {structured.map((block, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }}
        />
      ))}
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </>
  );
}
