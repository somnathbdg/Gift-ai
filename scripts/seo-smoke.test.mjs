import assert from 'node:assert/strict';
import { resolveGuide, SEO_PAGES, matchGuide } from '../src/seo/pages.ts';
import { SEED_PRODUCTS } from '../src/data/seedProducts.ts';
const base=process.env.SEO_TEST_BASE || 'http://127.0.0.1:3577';
const expected=['/',...SEO_PAGES.map(p=>'/'+p.slug)];
assert.equal(SEO_PAGES.length,17);
const titles=new Set(),canonical=new Set();
for(const path of expected){
 const res=await fetch(base+path,{redirect:'manual'});assert.equal(res.status,200,path);const html=await res.text();
 const title=html.match(/<title>(.*?)<\/title>/)?.[1],url=html.match(/rel="canonical" href="([^"]+)"/)?.[1];
 assert.ok(title&&url,path);assert.equal(url,'https://shop.todkart.com'+path,path);
 titles.add(title);canonical.add(url);
 assert.ok(/<h1>[^<]+<\/h1>/.test(html),path);
 assert.ok(html.includes('application/ld+json'),path);
 assert.ok(!html.includes('"availability":"https://schema.org/InStock"'),path);
 assert.match(html,/href="\/birthday-gifts"/);
}
assert.equal(titles.size,18);assert.equal(canonical.size,18);
for(const p of SEO_PAGES.filter(p=>p.maxPrice)){
 const matched=matchGuide(SEED_PRODUCTS,p);assert.ok(matched.every(x=>x.currency==='INR'&&x.price<=p.maxPrice));console.log(p.slug,matched.length);
}
assert.equal(resolveGuide("valentine's-day").slug,'valentines-day');assert.equal(resolveGuide('diwali-&-festive').slug,'diwali-festive');
const missing=await fetch(base+'/nonexistent-seo-test-20261223');assert.equal(missing.status,404);assert.match(missing.headers.get('x-robots-tag'),/noindex/);
for(const path of ['/admin','/search','/personalize','/gift-finder','/gift-message-generator','/digital-gift-card']){
 const res=await fetch(base+path);assert.equal(res.status,200);assert.match(res.headers.get('x-robots-tag'),/noindex/);assert.match(await res.text(),/name="robots" content="noindex, follow"/);
}
assert.equal((await fetch(base+'/api/unknown')).status,404);
assert.equal((await fetch(base+'/api/products')).status,200);
const sitemap=await (await fetch(base+'/sitemap.xml')).text();
assert.equal((sitemap.match(/<loc>/g)||[]).length,18);
for(const p of expected) assert.ok(sitemap.includes('<loc>https://shop.todkart.com'+p+'</loc>'));
const robots=await (await fetch(base+'/robots.txt')).text();assert.match(robots,/Disallow: \/admin/);assert.match(robots,/Sitemap: https:\/\/shop.todkart.com\/sitemap.xml/);
assert.equal((await fetch(base+'/finder',{redirect:'manual'})).status,301);
console.log('PASS: all 18 SEO pages, unique title/canonical, real 404, utility noindex, budget filters, aliases, sitemap and API');
