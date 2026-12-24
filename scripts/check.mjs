import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = (file) => readFileSync("out/" + file, "utf8");
const urls = Array.from(
  read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g),
  (m) => m[1],
);
assert.equal(urls.length, 12);
assert.ok(!existsSync("out/colour-studio"));
assert.ok(!existsSync("out/guides"));
const titles = new Set(),
  desc = new Set();
let links = 0;
for (const u of urls) {
  const route = new URL(u).pathname,
    html = read(route.slice(1) + "index.html");
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, route);
  assert.ok(html.includes('rel="canonical" href="' + u + '"'), route);
  assert.ok(html.includes('"@type":"HousePainter"'), route);
  assert.ok(!html.includes('/colour-studio/'), route);
  assert.ok(!html.includes('/guides/'), route);
  assert.equal(html.includes('Change the hero paint colour'), route === "/", route);
  assert.ok(!html.includes('slideshow-toggle') && !html.includes('review-count'), route);
  assert.ok(!html.includes("Canberra local time") && !html.includes("Images are illustrative."), route);
  assert.ok(!html.includes('Sample reviews') && !html.includes('Sample hours'), route);
  const footer = html.split("<footer>")[1].split("</footer>")[0];
  for (const label of [
    "Opening hours",
    "Monday",
    "Saturday",
    "Sunday",
    "www.google.com/maps?q=",
    "Open in Google Maps",
    "Instagram",
    "Facebook",
    "LinkedIn",
    'href="/inspiration/"',
  ])
    assert.ok(footer.includes(label), route + " " + label);
  if (route === "/" || route === "/about/") {
    assert.ok(
      html.includes('id="reviews"') && html.includes('id="why-choose-us"'),
      route,
    );
    assert.ok(html.includes("<blockquote>"), route);
    assert.ok(html.includes('Customer review carousel') && html.includes('Next review'), route);
  }
  if (route === "/contact/") {
    assert.ok(html.includes('value="whatsapp"') && html.includes('value="email"'), route);
    assert.ok(!html.includes('Copy enquiry') && !html.includes('Prepare enquiry'), route);
  }
  if (route === "/about/")
    assert.ok(html.includes('class="wrap block story"'));
  titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
  desc.add(html.match(/name="description" content="([^"]+)"/)[1]);
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const resource = new URL(link, u).pathname;
    assert.ok(
      existsSync(
        "out" + resource + (resource.endsWith("/") ? "index.html" : ""),
      ),
      route + " " + link,
    );
    links++;
  }
}
assert.equal(titles.size, urls.length);
assert.equal(desc.size, urls.length);
assert.ok(read("robots.txt").includes("sitemap.xml"));
console.log(
  urls.length +
    " pages with unique titles and descriptions, canonical links, H1 and structured data. " +
    links +
    " local links and asset references verified.",
);
