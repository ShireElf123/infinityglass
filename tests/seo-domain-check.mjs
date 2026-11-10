import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const domain='https://www.infinityautoglass.co.za';
const paths=['/','/find-glass/','/services/','/fleet/','/work/','/faq/','/contact/','/privacy/','/terms/'];
const base=process.env.BASE_URL||'http://localhost:4173';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE_PATH||undefined,args:['--no-sandbox']});
const context=await browser.newContext({javaScriptEnabled:false});
await context.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());
const page=await context.newPage();
for(const path of paths){
 const response=await page.goto(base+path);assert.equal(response.status(),200);
 const raw=await response.text();assert(!raw.includes('infinity-auto-glass-parts.vercel.app'));
 assert.equal(await page.locator('link[rel=canonical]').count(),1);
 assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),domain+path);
 assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),domain+path);
 for(const selector of ['meta[property="og:image"]','meta[name="twitter:image"]'])assert.equal(await page.locator(selector).getAttribute('content'),domain+'/assets/hero-workshop.webp');
 const schema=JSON.parse(await page.locator('#pageSchema').textContent());assert.equal(schema.url,domain+path);assert.equal(schema.about['@id'],domain+'/#business');
 const business=JSON.parse(await page.locator('script[type="application/ld+json"]').first().textContent());assert.equal(business.url,domain+'/');assert.equal(business['@id'],domain+'/#business');assert.equal(business.logo,domain+'/assets/brand/infinity-logo.webp');
 const hrefs=await page.locator('a[href]').evaluateAll(es=>es.map(e=>e.getAttribute('href')));
 assert(!hrefs.some(h=>h.includes('.vercel.app')));
 assert(await page.title());assert(await page.locator('meta[name=description]').getAttribute('content'));
}
const sitemap=await readFile('dist/sitemap.xml','utf8');
const xml=await page.evaluate(text=>{const doc=new DOMParser().parseFromString(text,'application/xml');return{errors:doc.querySelectorAll('parsererror').length,namespace:doc.documentElement.namespaceURI,urls:[...doc.querySelectorAll('loc')].map(e=>e.textContent)}},sitemap);
assert.equal(xml.errors,0);assert.equal(xml.namespace,'http://www.sitemaps.org/schemas/sitemap/0.9');assert.deepEqual(xml.urls,paths.map(p=>domain+p));
const robots=await readFile('dist/robots.txt','utf8');assert.equal(robots,`User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
await context.close();
// Check that client-side navigation does not reset metadata to the temporary host.
const live=await browser.newContext({reducedMotion:'reduce'});await live.route('**/*',r=>new URL(r.request().url()).origin===new URL(base).origin?r.continue():r.abort());
const client=await live.newPage();await client.goto(base);
for(const path of paths){await client.locator('.header').evaluate(()=>document.activeElement?.blur());await client.evaluate(path=>{const a=document.createElement('a');a.href=path;document.body.append(a);a.click();a.remove()},path);await client.waitForURL(base+path);assert.equal(await client.locator('link[rel=canonical]').getAttribute('href'),domain+path);assert.equal(await client.locator('meta[property="og:url"]').getAttribute('content'),domain+path);}
await browser.close();console.log('PASS fixed production domain on nine static pages, business/page JSON-LD, Open Graph/Twitter images, canonical links, client routing, XML sitemap and robots. Local build verification; not remote HTTP/header certification.');
