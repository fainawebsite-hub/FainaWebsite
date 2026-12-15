import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
const root = "out";
const base = "https://www.fainarestaurante.com";
const pairs = [["/pt","/en"],["/pt/ementa","/en/menu"],["/pt/sobre","/en/about"],["/pt/grupos-eventos","/en/groups-events"],["/pt/jantares-de-natal","/en/christmas-dinners"],["/pt/contactos","/en/contact"],["/pt/vagueira-a-mesa","/en/dining-in-vagueira"]];
const findPage = route => [join(root, route.slice(1)+".html"), join(root, route.slice(1), "index.html")].find(existsSync);
for (const pair of pairs) for (const route of pair) {
    const file = findPage(route);
    assert.ok(file, "Missing exported HTML: "+route);
    let html = readFileSync(file, "utf8");
    const lang = route.startsWith("/en") ? "en-GB" : "pt-PT";
    html = html.replace(/<html\b[^>]*>/i, tag => tag.replace(/\blang="[^"]*"/i, 'lang="'+lang+'"'));
    writeFileSync(file, html);
    const head = html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0] ?? "";
    assert.ok(head.includes('rel="canonical" href="'+base+route+'"'), "Canonical mismatch: "+route);
    for (const [code, target] of [["pt-PT",pair[0]],["en",pair[1]],["x-default",pair[0]]]) {
      assert.ok(new RegExp('<link[^>]*rel="alternate"[^>]*hreflang="'+code+'"[^>]*href="'+base+target+'"','i').test(head), "Missing hreflang "+code+": "+route);
    }
    assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(head), "Unexpected noindex: "+route);
    assert.ok(/<h1\b/i.test(html), "Missing H1: "+route);
    if (route === "/pt" || route === "/en") {
      const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>JSON.parse(m[1]));
      const entities=blocks.flatMap(b=>b["@graph"]??[b]);
      assert.equal(entities.filter(e=>e["@type"]==="Restaurant").length,1,"Restaurant entity must be unique");
    }
    console.log("SEO OK",route,lang);
}
const sitemap=readFileSync(join(root,"sitemap.xml"),"utf8");
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(urls.length,pairs.flat().length,"Unexpected sitemap size");
for(const route of pairs.flat()) assert.ok(urls.includes(base+route),"Sitemap missing "+route);
assert.ok(readFileSync(join(root,"robots.txt"),"utf8").includes(base+"/sitemap.xml"),"Robots sitemap mismatch");
assert.ok(existsSync(join(root,"404.html")),"Missing custom 404");
console.log("SEO checks passed: 14 pages, sitemap, robots, custom 404.");
