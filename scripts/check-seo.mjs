// Run after next build. Inspect the HTML crawlers receive without client JavaScript.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = ".next/server/app";
const read = (file) => readFileSync(join(root, file), "utf8");
const sitemap = read("sitemap.xml.body");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const indexed = new Set(urls);
assert.equal(indexed.size, urls.length, "Duplicate sitemap URL");
const site = new URL(urls[0]);
assert.ok(read("robots.txt.body").includes(new URL("/sitemap.xml", site).href));

const titles = new Set();
const descriptions = new Set();
const pages = readdirSync(root, { recursive: true }).filter(
  (file) => file.endsWith(".html") && !file.startsWith("_") && !file.includes("["),
);
for (const file of pages) {
  const html = read(file);
  for (const [, path] of html.matchAll(/<a [^>]*href="(\/[^"?#]*)/g)) {
    if (path !== "/") {
      assert.ok(pages.includes(path.slice(1) + ".html") || existsSync(join("public", path)), file + " → " + path);
    }
  }
  const head = html.split("</head>")[0];
  const url = new URL(file === "index.html" ? "/" : "/" + file.slice(0, -5), site);
  const single = (pattern) => {
    const matches = [...head.matchAll(pattern)];
    assert.equal(matches.length, 1, file + " " + pattern);
    return matches[0][1];
  };
  const meta = (key) => single(new RegExp('<meta (?:name|property)="' + key + '" content="([^"]+)"', "g"));
  const title = single(/<title>([^<]+)<\/title>/g);
  const description = meta("description");
  assert.ok(!titles.has(title) && !descriptions.has(description), file + " duplicate metadata");
  titles.add(title);
  descriptions.add(description);
  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  assert.equal(levels[0], 1, file + " must start with H1");
  assert.equal(levels.filter((level) => level === 1).length, 1, file + " must have one H1");
  for (let i = 1; i < levels.length; i++) {
    assert.ok(levels[i] <= levels[i - 1] + 1, file + " skipped a heading level");
  }
  assert.equal(new URL(single(/<link rel="canonical" href="([^"]+)"/g)).href, url.href);
  assert.equal(new URL(meta("og:url")).href, url.href);
  assert.equal(meta("og:image"), meta("twitter:image"), file);
  assert.equal(meta("twitter:card"), "summary_large_image");
  const image = new URL(meta("og:image"));
  assert.equal(image.origin, site.origin);
  assert.ok(existsSync(join("public", image.pathname)) || existsSync(join(root, image.pathname + ".body")), image.href);

  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  const types = schemas.map((schema) => schema["@type"]);
  if (url.pathname !== "/") assert.ok(types.includes("BreadcrumbList"), file);
  if (meta("robots").includes("noindex")) {
    assert.ok(!indexed.has(url.href), file);
    assert.ok(!types.includes("BlogPosting"), file);
  } else {
    assert.ok(indexed.delete(url.href), file + " missing from sitemap");
    assert.ok(schemas.some((s) => s.url === url.href && s.inLanguage === "id-ID"), file);
  }
}
assert.deepEqual([...indexed], [], "Sitemap contains pages without static HTML");
console.log(pages.length, "pages checked,", urls.length, "indexable URLs");
