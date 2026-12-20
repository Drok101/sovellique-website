const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const PLAY = "https://play.google.com/store/apps/details?id=app.sovellique";
const PLAY_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5v17l15-8.5z"/></svg>';

function chrome(prefix, current) {
  const p = prefix;
  const resourcesCurrent = current ? ' aria-current="page"' : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>__TITLE__</title>
<meta name="description" content="__DESC__">
<link rel="canonical" href="__CANONICAL__">
<meta name="dateModified" content="2026-12-20">
<meta property="og:title" content="__TITLE__">
<meta property="og:description" content="__DESC__">
<meta property="og:type" content="website">
<meta property="og:image" content="${p}assets/img/__IMAGE__">
<meta name="theme-color" content="#F9E5ED">
<link rel="icon" href="${p}assets/img/logo.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Cormorant+Garamond:ital,wght@1,500&display=swap">
<link rel="stylesheet" href="${p}assets/css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap nav">
    <a class="brand" href="${p}index.html" aria-label="SOVELLIQUE home"><img src="${p}assets/img/logo.webp" alt="" decoding="async" width="44" height="44"><span>SOVELLIQUE</span></a>
    <ul class="nav-links">
      <li><a href="${p}index.html">Home</a></li>
      <li><button type="button" data-dropdown-btn aria-expanded="false" aria-controls="features-menu">Features <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
        <div class="dropdown" id="features-menu"><a href="${p}beauty-organizer/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M4 12h16"/><rect x="6" y="5" width="3" height="7" rx="1"/><rect x="11" y="3" width="3" height="9" rx="1"/><rect x="7" y="14" width="4" height="6" rx="1"/><rect x="14" y="15" width="3" height="5" rx="1"/></svg></span><span><strong>Beauty Organizer</strong><small>Your whole collection on one digital shelf</small></span></a><a href="${p}makeup-tracker/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21h6V12H9z"/><path d="M10 12V7l4-3v8"/></svg></span><span><strong>Makeup Tracker</strong><small>Log uses and see what you really reach for</small></span></a><a href="${p}skincare-tracker/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg></span><span><strong>Skincare Tracker</strong><small>Serums, creams and SPF, opened and tracked</small></span></a><a href="${p}beauty-wishlist/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/></svg></span><span><strong>Beauty Wishlist</strong><small>Save the products you want, by list</small></span></a><a href="${p}vision-boards/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="8" height="10" rx="2"/><rect x="13" y="4" width="8" height="6" rx="2"/><rect x="13" y="12" width="8" height="8" rx="2"/><rect x="3" y="16" width="8" height="4" rx="2"/></svg></span><span><strong>Vision Boards</strong><small>Images, words and goals for the life ahead</small></span></a><a href="${p}moodboards/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg></span><span><strong>Moodboards</strong><small>Collect an aesthetic, a palette, a feeling</small></span></a><a href="${p}self-care-routines/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span><span><strong>Self-Care Routines</strong><small>Gentle morning and evening rituals</small></span></a><a href="${p}personal-journal/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/></svg></span><span><strong>Personal Journal</strong><small>Private pages for thoughts and photos</small></span></a><a href="${p}personal-goals/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></span><span><strong>Personal Goals</strong><small>Goals, guided journeys and milestones</small></span></a><a class="all" href="${p}features/index.html">See all features <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div></li>
      <li><a href="${p}pricing/index.html">Pricing</a></li>
      <li><a href="${p}about/index.html">About</a></li>
      <li><a href="${p}blog/index.html">Blog</a></li>
      <li><a href="${p}resources/index.html"${resourcesCurrent}>Resources</a></li>
    </ul>
    <div class="nav-cta"><a class="btn btn-primary" href="${PLAY}">Get the app</a></div>
    <button class="menu-btn" type="button" data-menu-btn aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span class="i-open"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></span><span class="i-close" style="display:none"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></span></button>
  </div>
</header>
<nav class="mobile-panel" id="mobile-menu" aria-label="Mobile">
    <a href="${p}index.html">Home</a>
    <a href="${p}features/index.html">All features</a>
    <div class="group">Features</div>
    <div class="sub"><a href="${p}beauty-organizer/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M4 12h16"/><rect x="6" y="5" width="3" height="7" rx="1"/><rect x="11" y="3" width="3" height="9" rx="1"/><rect x="7" y="14" width="4" height="6" rx="1"/><rect x="14" y="15" width="3" height="5" rx="1"/></svg></span>Beauty Organizer</a><a href="${p}makeup-tracker/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21h6V12H9z"/><path d="M10 12V7l4-3v8"/></svg></span>Makeup Tracker</a><a href="${p}skincare-tracker/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg></span>Skincare Tracker</a><a href="${p}beauty-wishlist/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9c-2-4-6-4-6-1.5S10 9 12 9zm0 0c2-4 6-4 6-1.5S14 9 12 9z"/></svg></span>Beauty Wishlist</a><a href="${p}vision-boards/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="8" height="10" rx="2"/><rect x="13" y="4" width="8" height="6" rx="2"/><rect x="13" y="12" width="8" height="8" rx="2"/><rect x="3" y="16" width="8" height="4" rx="2"/></svg></span>Vision Boards</a><a href="${p}moodboards/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg></span>Moodboards</a><a href="${p}self-care-routines/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></span>Self-Care Routines</a><a href="${p}personal-journal/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6"/></svg></span>Personal Journal</a><a href="${p}personal-goals/index.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg></span>Personal Goals</a></div>
    <div class="group">More</div>
    <a href="${p}pricing/index.html">Pricing</a>
    <a href="${p}about/index.html">About</a>
    <a href="${p}blog/index.html">Blog</a>
    <a href="${p}resources/index.html"${resourcesCurrent}>Resources</a>
    <a href="${p}faq/index.html">FAQ</a>
    <a href="${p}contact/index.html">Contact</a>
    <a class="btn btn-primary" href="${PLAY}">Get the app</a>
  </nav>
<main id="main">
__BODY__
</main>
<footer class="site-footer">
  <img src="${p}assets/img/peony.webp" alt="" class="deco" style="width:220px;right:-60px;top:-40px" decoding="async">
  <img src="${p}assets/img/sparkleL.webp" alt="" class="deco" style="width:40px;right:18%;bottom:120px" decoding="async">
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="${p}index.html" aria-label="SOVELLIQUE home"><img src="${p}assets/img/logo.webp" alt="" decoding="async" width="44" height="44"><span>SOVELLIQUE</span></a>
        <p>Your beauty. Your vision. Your becoming.</p>
        <a class="play-badge" href="${PLAY}"><img src="${p}assets/img/google-play-badge.png" alt="Get it on Google Play" width="646" height="250"></a>
      </div>
      <div><h4>Product</h4><ul><li><a href="${p}features/index.html">Features</a></li><li><a href="${p}beauty-organizer/index.html">Beauty Organizer</a></li><li><a href="${p}makeup-tracker/index.html">Makeup Tracker</a></li><li><a href="${p}skincare-tracker/index.html">Skincare Tracker</a></li><li><a href="${p}vision-boards/index.html">Vision Boards</a></li><li><a href="${p}moodboards/index.html">Moodboards</a></li><li><a href="${p}pricing/index.html">Pricing</a></li></ul></div>
      <div><h4>Self-care</h4><ul><li><a href="${p}beauty-wishlist/index.html">Beauty Wishlist</a></li><li><a href="${p}self-care-routines/index.html">Self-Care Routines</a></li><li><a href="${p}personal-journal/index.html">Personal Journal</a></li><li><a href="${p}personal-goals/index.html">Personal Goals</a></li></ul></div>
      <div><h4>Explore</h4><ul><li><a href="${p}resources/index.html">Resources</a></li><li><a href="${p}blog/index.html">Blog</a></li><li><a href="${p}blog/index.html#beauty">Beauty guides</a></li><li><a href="${p}blog/vision-board-ideas/index.html">Vision board ideas</a></li><li><a href="${p}blog/index.html#self-care">Self-care guides</a></li></ul></div>
      <div><h4>Company</h4><ul><li><a href="${p}about/index.html">About</a></li><li><a href="${p}contact/index.html">Contact</a></li><li><a href="${p}faq/index.html">FAQ</a></li></ul></div>
      <div><h4>Legal</h4><ul><li><a href="${p}privacy/index.html">Privacy Policy</a></li><li><a href="${p}terms/index.html">Terms of Use</a></li><li><a href="${p}cookies/index.html">Cookie Policy</a></li></ul></div>
    </div>
    <div class="foot-bottom">
      <span>© <span data-year>2026</span> SOVELLIQUE. All rights reserved.</span>
      <nav aria-label="Legal"><a href="${p}privacy/index.html">Privacy</a><a href="${p}terms/index.html">Terms</a><a href="${p}cookies/index.html">Cookies</a></nav>
    </div>
  </div>
</footer>
<script src="${p}assets/js/site.js"></script>
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}

function page(file, prefix, meta, body, current = false) {
  const html = chrome(prefix, current)
    .replaceAll("__TITLE__", meta.title)
    .replaceAll("__DESC__", meta.description)
    .replaceAll("__CANONICAL__", meta.canonical)
    .replaceAll("__IMAGE__", meta.image)
    .replace("__BODY__", body);
  const dest = path.join(ROOT, "content", file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
}

const hubBody = `
<section class="hero">
  <div class="blob a"></div><div class="blob b"></div>
  <div class="wrap hero-grid">
    <div>
      <span class="kicker">Free printables</span>
      <h1>Free beauty and self-care resources</h1>
      <p class="lead">Download a makeup inventory template, a usage tracker, a beauty wishlist, a self-care planner, or the 2027 vision board checklist. No account, email or payment is needed.</p>
      <div class="btn-row"><a class="btn btn-primary" href="#library">Browse the library</a><a class="btn btn-soft" href="${PLAY}">${PLAY_ICON}Get SOVELLIQUE</a></div>
    </div>
    <div><div class="stage " role="img" aria-label="Illustrated lipstick, notebook, candle and peony"><img src="../assets/img/lipstick.webp" alt="" class="float" style="left:8%;top:12%;width:28%;rotate:-8deg" decoding="async"><img src="../assets/img/notebook.webp" alt="" class="float d2" style="left:38%;top:8%;width:30%;rotate:5deg" decoding="async"><img src="../assets/img/candle.webp" alt="" class="float d3" style="left:68%;top:22%;width:24%;rotate:6deg" decoding="async"><img src="../assets/img/peony.webp" alt="" class="" style="left:22%;top:56%;width:28%;rotate:0deg" decoding="async"><img src="../assets/img/palette.webp" alt="" class="" style="left:58%;top:54%;width:28%;rotate:-4deg" decoding="async"></div></div>
  </div>
</section>
<section class="band" id="library">
  <div class="wrap">
    <div class="section-head center"><h2>Printable templates you can keep.</h2><p class="lead ink">Each resource is a real file. Open the page, look at the preview, then download the PDF or spreadsheet.</p></div>
    <div class="grid g2">
      <a class="card art resource-card" href="makeup-inventory-template/index.html"><div class="pic"><img src="../assets/img/preview-makeup-inventory-sample.webp" alt="Preview of the makeup inventory template with sample products" decoding="async"></div><div class="body"><h3>Makeup inventory template</h3><p>A makeup collection spreadsheet with product name, brand, category, shade, opening date, expiration date, usage count and notes.</p><span class="link">Open the template</span></div></a>
      <a class="card art resource-card" href="makeup-usage-tracker/index.html"><div class="pic"><img src="../assets/img/preview-makeup-usage-sample.webp" alt="Preview of the makeup usage tracker with sample usage counts" decoding="async"></div><div class="body"><h3>Makeup usage tracker</h3><p>A makeup use tracker for product names, usage counts, last-used dates and notes.</p><span class="link">Open the tracker</span></div></a>
      <a class="card art resource-card" href="beauty-wishlist-template/index.html"><div class="pic"><img src="../assets/img/preview-beauty-wishlist-sample.webp" alt="Preview of the beauty wishlist template with sample wishes" decoding="async"></div><div class="body"><h3>Beauty wishlist template</h3><p>A makeup wishlist template and skincare wishlist template with product name, brand, shade, price, category and notes.</p><span class="link">Open the wishlist</span></div></a>
      <a class="card art resource-card" href="self-care-planner/index.html"><div class="pic"><img src="../assets/img/preview-self-care-planner.webp" alt="Preview of the daily self-care planner with morning and evening routines" decoding="async"></div><div class="body"><h3>Self-care planner</h3><p>A daily self-care checklist and weekly self-care routine planner with morning routines, evening routines and reflection.</p><span class="link">Open the planner</span></div></a>
      <a class="card art resource-card" href="../blog/vision-board-ideas/index.html#checklist"><div class="pic"><img src="../assets/img/preview-vision-checklist.webp" alt="Preview of the 2027 vision board planning checklist" decoding="async"></div><div class="body"><h3>2027 vision board planning checklist</h3><p>A free checklist that sits with the existing 2027 vision board ideas guide. Download it from that article.</p><span class="link">Open the checklist</span></div></a>
    </div>
  </div>
</section>
<section class="band pink">
  <div class="wrap">
    <div class="section-head center"><h2>Paper first, or the Android app.</h2><p class="lead ink">These sheets are useful on their own. SOVELLIQUE is a separate Android app if you later want a digital beauty shelf, wishlists, rituals and vision boards on your phone.</p></div>
    <div class="grid g3">
      <article class="card"><h3>Keep the files</h3><p>Print a page or fill the CSV in a spreadsheet app. The downloads stay free, and they do not ask for an email address.</p></article>
      <article class="card"><h3>Use the sample as a guide</h3><p>Completed examples use sample product names already shown on this website. They are illustrations, not a shopping list.</p></article>
      <article class="card"><h3>Move to the app if you want</h3><p>The app can store products, log uses, keep named wishlists and hold a vision board. It does not import these spreadsheets.</p></article>
    </div>
  </div>
</section>
<section class="band" id="download"><div class="wrap"><div class="cta-band">
  <div><h2>Keep the same ideas on your phone.</h2><p class="lead ink">SOVELLIQUE is an Android app for a beauty shelf, wishlists, rituals and vision boards. Free to start.</p>
  <div class="btn-row"><a class="btn btn-primary" href="${PLAY}">${PLAY_ICON}Get SOVELLIQUE</a> <a class="btn btn-soft" href="../pricing/index.html">See pricing</a></div></div>
  <div class="stage " aria-hidden="true"><img src="../assets/img/perfume.webp" alt="" class="float" style="left:6%;top:8%;width:40%;rotate:-6deg" decoding="async"><img src="../assets/img/palette.webp" alt="" class="float d2" style="left:46%;top:22%;width:44%;rotate:7deg" decoding="async"><img src="../assets/img/lipstick.webp" alt="" class="float d3" style="left:18%;top:44%;width:34%;rotate:-10deg" decoding="async"><img src="../assets/img/peony.webp" alt="" class="" style="left:66%;top:2%;width:26%;rotate:0deg" decoding="async"></div></div></div></section>
`;

function resourcePage(opts) {
  return `
<section class="hero">
  <div class="blob a"></div><div class="blob b"></div>
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="../../index.html">Home</a><span>/</span><a href="../index.html">Resources</a><span>/</span><span>${opts.crumb}</span></nav>
    <div class="hero-grid">
      <div>
        <span class="kicker">${opts.kicker}</span>
        <h1>${opts.h1}</h1>
        <p class="lead">${opts.lead}</p>
        <div class="btn-row">${opts.downloads}<a class="btn btn-soft" href="${PLAY}">${PLAY_ICON}Get SOVELLIQUE</a></div>
      </div>
      <div>
        <figure class="resource-preview">
          <img src="../../assets/img/${opts.preview}" alt="${opts.previewAlt}" decoding="async">
          <figcaption>${opts.previewCaption}</figcaption>
        </figure>
      </div>
    </div>
  </div>
</section>
<section class="band">
  <div class="wrap">
    <div class="section-head"><h2>How to use this resource</h2></div>
    ${opts.instructions}
  </div>
</section>
<section class="band pink">
  <div class="wrap">
    <div class="section-head"><h2>A completed example</h2><p class="lead ink">${opts.exampleLead}</p></div>
    <figure class="resource-preview">
      <img src="../../assets/img/${opts.samplePreview}" alt="${opts.sampleAlt}" decoding="async">
      <figcaption>${opts.sampleCaption}</figcaption>
    </figure>
    ${opts.exampleTable}
  </div>
</section>
<section class="band">
  <div class="wrap split">
    <div>
      <span class="kicker">Digital alternative</span>
      <h2>${opts.appTitle}</h2>
      <p class="lead ink">${opts.appCopy}</p>
      <div class="btn-row"><a class="btn btn-primary" href="${PLAY}">${PLAY_ICON}Get SOVELLIQUE</a><a class="btn btn-soft" href="${opts.appHref}">${opts.appLabel}</a></div>
    </div>
    <div class="shot-wrap"><div class="circle"></div><div class="phone"><img src="../../assets/img/${opts.screen}" alt="${opts.screenAlt}" decoding="async"></div></div>
  </div>
</section>
<section class="band tight porcelain"><div class="wrap"><h2 style="font-size:clamp(24px,2.6vw,32px);margin-bottom:24px">Related pages</h2><div class="related">${opts.related}</div></div></section>
<section class="band" id="download"><div class="wrap"><div class="cta-band">
  <div><h2>${opts.ctaTitle}</h2><p class="lead ink">${opts.ctaCopy}</p>
  <div class="btn-row"><a class="btn btn-primary" href="${PLAY}">${PLAY_ICON}Get SOVELLIQUE</a> <a class="btn btn-soft" href="../index.html">All free resources</a></div></div>
  <div class="stage " aria-hidden="true"><img src="../../assets/img/perfume.webp" alt="" class="float" style="left:6%;top:8%;width:40%;rotate:-6deg" decoding="async"><img src="../../assets/img/palette.webp" alt="" class="float d2" style="left:46%;top:22%;width:44%;rotate:7deg" decoding="async"><img src="../../assets/img/lipstick.webp" alt="" class="float d3" style="left:18%;top:44%;width:34%;rotate:-10deg" decoding="async"></div></div></div></section>
`;
}

page(
  "resources/index.html",
  "../",
  {
    title: "Free Beauty and Self-Care Resources | SOVELLIQUE",
    description:
      "Download free makeup inventory, usage tracker, beauty wishlist and self-care planner templates, plus a 2027 vision board checklist. No account required.",
    canonical: "/resources/",
    image: "preview-makeup-inventory-sample.webp",
  },
  hubBody,
  true,
);

page(
  "resources/makeup-inventory-template/index.html",
  "../../",
  {
    title: "Makeup Inventory Template and Collection Spreadsheet | SOVELLIQUE",
    description:
      "Free makeup inventory template and makeup collection spreadsheet. Track product name, brand, shade, opening date, expiration date, usage count and notes.",
    canonical: "/resources/makeup-inventory-template/",
    image: "preview-makeup-inventory-sample.webp",
  },
  resourcePage({
    crumb: "Makeup inventory template",
    kicker: "Makeup collection tracker",
    h1: "Makeup inventory template",
    lead: "A free makeup inventory spreadsheet for the products you already own. Download the PDF to print, or the CSV to keep as a makeup collection tracker.",
    downloads:
      '<a class="btn btn-primary" href="/resources/makeup-inventory-template.pdf" download="sovellique-makeup-inventory-template.pdf">Download PDF</a><a class="btn btn-soft" href="/resources/makeup-inventory-template.csv" download="sovellique-makeup-inventory-template.csv">Download CSV</a>',
    preview: "preview-makeup-inventory.webp",
    previewAlt: "Blank makeup inventory template with columns for product name, brand, category, shade, opened date, expiration date, uses and notes",
    previewCaption: "The blank makeup inventory template. One row is one product.",
    instructions: `<ol class="steps"><li>Download the PDF if you want to print the sheet, or the CSV if you want to type in a spreadsheet.</li><li>Write one product on each line: product name, brand, category, shade, opening date, expiration date, usage count and notes.</li><li>Copy the opening date from the day you first used the product. Copy the expiration date from the pack if one is printed.</li><li>Add one to the usage count when you wear the product, if you want a simple makeup collection tracker.</li><li>Leave a field blank if you do not know it yet. An incomplete row is still useful.</li></ol><p>This template does not calculate dates or totals. You fill those in yourself.</p>`,
    exampleLead: "These rows use sample products already shown on the SOVELLIQUE website. They are examples of a filled makeup collection spreadsheet, not a recommended collection.",
    samplePreview: "preview-makeup-inventory-sample.webp",
    sampleAlt: "Completed makeup inventory sample with Velvet Matte Lipstick, Nude Edit Palette and other sample products",
    sampleCaption: "A filled sample page from the downloadable PDF.",
    exampleTable: `<div class="table-scroll" style="margin-top:22px"><table class="resource-table"><thead><tr><th>Product name</th><th>Brand</th><th>Category</th><th>Shade</th><th>Opening date</th><th>Expiration date</th><th>Usage count</th><th>Notes</th></tr></thead><tbody><tr><td>Velvet Matte Lipstick</td><td>Maison Rosé</td><td>Makeup</td><td>Rose Nude 04</td><td>2026-09-12</td><td>2027-09-12</td><td>18</td><td>Everyday nude</td></tr><tr><td>Nude Edit Palette</td><td>Atelier Nue</td><td>Makeup</td><td>Nude Edit</td><td>2026-06-02</td><td>2028-06-02</td><td>26</td><td>Work palette</td></tr><tr><td>Second Skin Tint</td><td>Lune Beauty</td><td>Makeup</td><td>2N</td><td>2026-08-20</td><td>2027-08-20</td><td>33</td><td>Running low</td></tr><tr><td>Petal Cheek Blush</td><td>Petal &amp; Co.</td><td>Makeup</td><td>Petal</td><td>2026-07-14</td><td>2028-07-14</td><td>14</td><td>Soft everyday</td></tr><tr><td>Soft Lift Mascara</td><td>Lash Atelier</td><td>Makeup</td><td>Black</td><td>2026-10-08</td><td>2027-01-08</td><td>22</td><td>Replace soon</td></tr></tbody></table></div><p class="sample-note">Sample entries only. Dates and usage counts are illustrations for this example.</p>`,
    appTitle: "Keep the same inventory on your phone.",
    appCopy: "SOVELLIQUE is an Android app with a digital beauty shelf. You can add a product with a photo, brand, name, shade and category, then search or filter the shelf. It does not import this spreadsheet. Free includes 15 products.",
    appHref: "../../makeup-tracker/index.html",
    appLabel: "See the makeup tracker",
    screen: "screen-beauty-shelf.webp",
    screenAlt: "SOVELLIQUE beauty shelf with sample products",
    related:
      '<a href="../../makeup-tracker/index.html"><img src="../../assets/img/lipstick.webp" alt="" decoding="async"><span><strong>Makeup Tracker</strong><small>Log uses and see what you really reach for</small></span></a><a href="../makeup-usage-tracker/index.html"><img src="../../assets/img/palette.webp" alt="" decoding="async"><span><strong>Makeup usage tracker</strong><small>Usage counts, last-used dates and notes</small></span></a><a href="../../blog/how-to-organize-makeup/index.html"><img src="../../assets/img/brushes.webp" alt="" decoding="async"><span><strong>Organize makeup</strong><small>A slower guide to editing a makeup bag</small></span></a>',
    ctaTitle: "Start a digital makeup inventory.",
    ctaCopy: "SOVELLIQUE is an Android app. Keep your collection on a beauty shelf and log each use. Free to start.",
  }),
);

page(
  "resources/makeup-usage-tracker/index.html",
  "../../",
  {
    title: "Makeup Usage Tracker Spreadsheet | SOVELLIQUE",
    description:
      "Free makeup usage tracker and makeup use tracker spreadsheet. Record product names, usage counts, last-used dates and notes.",
    canonical: "/resources/makeup-usage-tracker/",
    image: "preview-makeup-usage-sample.webp",
  },
  resourcePage({
    crumb: "Makeup usage tracker",
    kicker: "Makeup use tracker",
    h1: "Makeup usage tracker",
    lead: "A free makeup usage tracker spreadsheet for product names, usage counts, last-used dates and notes. Download the PDF or CSV and keep a simple record of what you actually wear.",
    downloads:
      '<a class="btn btn-primary" href="/resources/makeup-usage-tracker.pdf" download="sovellique-makeup-usage-tracker.pdf">Download PDF</a><a class="btn btn-soft" href="/resources/makeup-usage-tracker.csv" download="sovellique-makeup-usage-tracker.csv">Download CSV</a>',
    preview: "preview-makeup-usage.webp",
    previewAlt: "Blank makeup usage tracker with columns for product name, usage count, last used and notes",
    previewCaption: "The blank makeup usage tracker. Update the count and the last-used date yourself.",
    instructions: `<ol class="steps"><li>Download the PDF to print, or the CSV to keep as a makeup usage tracker spreadsheet.</li><li>Write each product name once.</li><li>Add one to the usage count each time you wear it.</li><li>Change the last-used date on the same day, so unused products are easy to see.</li><li>Use Notes for a shade, a reason you skip it, or a reminder to replace it.</li></ol><p>The sheet does not add the counts for you. If you later want the app to keep the count, that happens in SOVELLIQUE when you tap Log use. The app does not import this file.</p>`,
    exampleLead: "The sample uses the same sample shelf already shown on the makeup tracker page. The counts are illustrations, not customer results.",
    samplePreview: "preview-makeup-usage-sample.webp",
    sampleAlt: "Completed makeup usage tracker sample with Velvet Matte Lipstick at 18 uses and other sample products",
    sampleCaption: "A filled sample page from the downloadable PDF.",
    exampleTable: `<div class="table-scroll" style="margin-top:22px"><table class="resource-table"><thead><tr><th>Product name</th><th>Usage count</th><th>Last used</th><th>Notes</th></tr></thead><tbody><tr><td>Velvet Matte Lipstick</td><td>18</td><td>Today</td><td>Reached for most mornings</td></tr><tr><td>Nude Edit Eyeshadow Palette</td><td>26</td><td>Yesterday</td><td>Workdays</td></tr><tr><td>Second Skin Tint</td><td>33</td><td>Today</td><td>Running low</td></tr><tr><td>Petal Cheek Blush</td><td>14</td><td>3 days ago</td><td>Soft everyday blush</td></tr><tr><td>Glass Gloss Trio</td><td>9</td><td>Last week</td><td>Mostly evenings</td></tr></tbody></table></div><p class="sample-note">Sample entries only, taken from the sample shelf on this website.</p>`,
    appTitle: "Log a use when you put it on.",
    appCopy: "In the SOVELLIQUE Android app, tap Log use after you wear a product. The app adds one to the count and remembers the last time you used it. That is a digital makeup use tracker. It does not import this spreadsheet.",
    appHref: "../../makeup-tracker/index.html",
    appLabel: "See the makeup tracker",
    screen: "screen-product-detail.webp",
    screenAlt: "SOVELLIQUE product page with Log use",
    related:
      '<a href="../makeup-inventory-template/index.html"><img src="../../assets/img/lipstick.webp" alt="" decoding="async"><span><strong>Makeup inventory template</strong><small>Shade, opening date and expiration date</small></span></a><a href="../../makeup-tracker/index.html"><img src="../../assets/img/palette.webp" alt="" decoding="async"><span><strong>Makeup Tracker</strong><small>Log uses in the Android app</small></span></a><a href="../../blog/how-to-organize-makeup/index.html"><img src="../../assets/img/brushes.webp" alt="" decoding="async"><span><strong>Organize makeup</strong><small>Keep a record of what you actually use</small></span></a>',
    ctaTitle: "Track makeup use on Android.",
    ctaCopy: "SOVELLIQUE is an Android app. Log each use and see what you actually wear. Free to start.",
  }),
);

page(
  "resources/beauty-wishlist-template/index.html",
  "../../",
  {
    title: "Beauty Wishlist Template for Makeup and Skincare | SOVELLIQUE",
    description:
      "Free beauty wishlist template, makeup wishlist template and skincare wishlist template. Save product name, brand, shade, price, category and notes.",
    canonical: "/resources/beauty-wishlist-template/",
    image: "preview-beauty-wishlist-sample.webp",
  },
  resourcePage({
    crumb: "Beauty wishlist template",
    kicker: "Makeup and skincare wishes",
    h1: "Beauty wishlist template",
    lead: "A free beauty wishlist template for makeup and skincare you want later. Record product name, brand, shade, price, category and notes, then wait before you buy.",
    downloads:
      '<a class="btn btn-primary" href="/resources/beauty-wishlist-template.pdf" download="sovellique-beauty-wishlist-template.pdf">Download PDF</a><a class="btn btn-soft" href="/resources/beauty-wishlist-template.csv" download="sovellique-beauty-wishlist-template.csv">Download CSV</a>',
    preview: "preview-beauty-wishlist.webp",
    previewAlt: "Blank beauty wishlist template with columns for product name, brand, shade, price, category and notes",
    previewCaption: "The blank beauty wishlist template. Use it as a makeup wishlist or a skincare wishlist.",
    instructions: `<ol class="steps"><li>Download the PDF to print, or the CSV to keep a digital list.</li><li>Write the exact product name, brand, shade or size, and category.</li><li>Add the price you saw, if you want a budget note. Leave it blank if you are not ready to decide.</li><li>Use Notes for the list name, such as Birthday list or Summer skin, and for why you want it.</li><li>Keep wishes off your owned-product list until the product is yours.</li></ol><p>For a slower method, read <a href="../../blog/create-beauty-wishlist/index.html">how to create a beauty wishlist</a>.</p>`,
    exampleLead: "These wishes use sample product names already shown on the beauty wishlist page. Price is left as Example, because this sheet is not a price list.",
    samplePreview: "preview-beauty-wishlist-sample.webp",
    sampleAlt: "Completed beauty wishlist sample with Eau de Pivoine, Nude Edit Palette II and Glow Niacinamide Serum",
    sampleCaption: "A filled sample page from the downloadable PDF.",
    exampleTable: `<div class="table-scroll" style="margin-top:22px"><table class="resource-table"><thead><tr><th>Product name</th><th>Brand</th><th>Shade</th><th>Price</th><th>Category</th><th>Notes</th></tr></thead><tbody><tr><td>Eau de Pivoine 50ml</td><td>Maison Pivoine</td><td>50ml</td><td>Example</td><td>Fragrance</td><td>Birthday list</td></tr><tr><td>Nude Edit Palette II</td><td>Atelier Nue</td><td>Nude Edit II</td><td>Example</td><td>Makeup</td><td>Wait two weeks</td></tr><tr><td>Glow Niacinamide Serum</td><td>Lune Skin</td><td>30ml</td><td>Example</td><td>Skincare</td><td>Summer skin list</td></tr><tr><td>Petal Hand Mirror</td><td>Petal &amp; Co.</td><td>Pink</td><td>Example</td><td>Accessories</td><td>Gift idea</td></tr></tbody></table></div><p class="sample-note">Sample entries only. Prices are placeholders for the amount you would write yourself.</p>`,
    appTitle: "Keep wishes on named lists.",
    appCopy: "The SOVELLIQUE Android app lets you keep wishlists named in your own words, save the product details, and move a wish onto the shelf when it is yours. Free includes two wishlists. The app does not import this spreadsheet, and it does not store a price field as part of a wish.",
    appHref: "../../beauty-wishlist/index.html",
    appLabel: "See the beauty wishlist",
    screen: "screen-beauty-shelf.webp",
    screenAlt: "SOVELLIQUE beauty shelf, used to check products you already own before buying a wish",
    related:
      '<a href="../../beauty-wishlist/index.html"><img src="../../assets/img/perfume.webp" alt="" decoding="async"><span><strong>Beauty Wishlist</strong><small>Named lists in the Android app</small></span></a><a href="../../blog/create-beauty-wishlist/index.html"><img src="../../assets/img/scene-perfume.webp" alt="" decoding="async"><span><strong>Wishlist guide</strong><small>How to create a makeup and skincare wishlist</small></span></a><a href="../makeup-inventory-template/index.html"><img src="../../assets/img/lipstick.webp" alt="" decoding="async"><span><strong>Makeup inventory template</strong><small>List what you already own</small></span></a>',
    ctaTitle: "Save wishes in the Android app.",
    ctaCopy: "SOVELLIQUE is an Android app. Keep named wishlists and check your shelf before you buy. Free to start.",
  }),
);

page(
  "resources/self-care-planner/index.html",
  "../../",
  {
    title: "Self-Care Planner and Daily Self-Care Checklist | SOVELLIQUE",
    description:
      "Free self-care planner, daily self-care checklist and self-care routine planner. Customize morning routines, evening routines and reflection.",
    canonical: "/resources/self-care-planner/",
    image: "preview-self-care-planner.webp",
  },
  resourcePage({
    crumb: "Self-care planner",
    kicker: "Daily and weekly",
    h1: "Self-care planner",
    lead: "A free daily self-care checklist and weekly self-care routine planner. Rewrite the morning routine, the evening routine and the reflection prompts so they fit your own days.",
    downloads:
      '<a class="btn btn-primary" href="/resources/self-care-planner.pdf" download="sovellique-self-care-planner.pdf">Download PDF</a>',
    preview: "preview-self-care-planner.webp",
    previewAlt: "Daily self-care planner with morning routine, evening routine and reflection boxes",
    previewCaption: "The daily page. Starter steps are printed so you can keep them or replace them.",
    instructions: `<ol class="steps"><li>Download the PDF. It includes a daily page, a weekly page and a sample day.</li><li>Write the date. Tick a morning step when you do it, or cross out a starter step and write your own.</li><li>Do the same for the evening routine.</li><li>Use the reflection boxes for a short note, not a long journal entry.</li><li>On the weekly page, mark the days you want to keep a ritual. Leave a box empty if the day changes.</li></ol><p>The planner is meant to be rewritten. A routine you can repeat is more useful than a long list you abandon.</p>`,
    exampleLead: "This sample day uses gentle steps already described in the SOVELLIQUE morning routine guide. It is an example, not a required routine.",
    samplePreview: "preview-self-care-planner-sample.webp",
    sampleAlt: "Completed sample self-care day with morning and evening steps ticked and a short reflection",
    sampleCaption: "A filled sample day from the downloadable PDF.",
    exampleTable: `<div class="table-scroll" style="margin-top:22px"><table class="resource-table"><thead><tr><th>Part of the day</th><th>Sample entry</th><th>Done</th></tr></thead><tbody><tr><td>Morning</td><td>Water first, open the curtains, stretch, cleanse, moisturize, SPF</td><td>Yes</td></tr><tr><td>Morning</td><td>Write three lines</td><td>Left for later</td></tr><tr><td>Evening</td><td>Remove makeup, evening skincare, lay out tomorrow</td><td>Yes</td></tr><tr><td>Evening</td><td>Read ten pages</td><td>Left for later</td></tr><tr><td>Reflection</td><td>The morning felt easier after the glass of water. Tomorrow I will keep the same short routine.</td><td>Written</td></tr></tbody></table></div><p class="sample-note">Sample day only.</p>`,
    appTitle: "Keep gentle rituals on your phone.",
    appCopy: "SOVELLIQUE is an Android app with self-care routines. You can build a morning or evening ritual, tick steps as you go, and see your pace for the day. Free includes basic rituals. The app does not import this planner.",
    appHref: "../../self-care-routines/index.html",
    appLabel: "See self-care routines",
    screen: "screen-rituals.webp",
    screenAlt: "SOVELLIQUE Self-Care Routines screen",
    related:
      '<a href="../../self-care-routines/index.html"><img src="../../assets/img/candle.webp" alt="" decoding="async"><span><strong>Self-Care Routines</strong><small>Gentle morning and evening rituals</small></span></a><a href="../../blog/morning-self-care-routine/index.html"><img src="../../assets/img/sunrise.webp" alt="" decoding="async"><span><strong>Morning routine</strong><small>Ten calm minutes to start the day</small></span></a><a href="../../blog/personal-reset-routine/index.html"><img src="../../assets/img/bath.webp" alt="" decoding="async"><span><strong>Personal reset</strong><small>A slower routine for a heavy day</small></span></a>',
    ctaTitle: "Build a routine you can repeat.",
    ctaCopy: "SOVELLIQUE is an Android app. Keep gentle daily rituals beside your beauty shelf. Free to start.",
  }),
);

console.log("Wrote resource pages");
