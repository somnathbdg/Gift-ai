import type { Product } from '../types';
import { SITE, HOME_TITLE, HOME_DESCRIPTION, SEO_PAGES, resolveGuide, matchGuide, guideSchema } from './pages';

const escapeHTML=(v:unknown)=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
const json=(v:unknown)=>JSON.stringify(v).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const utility:Record<string,string>={'/search':'Browse Gift Ideas','/gift-finder':'AI Gift Finder','/personalize':'Gift Personalization','/gift-message-generator':'Gift Message Generator','/digital-gift-card':'Digital Gift Card','/admin':'Admin Dashboard'};
const guideLinks=()=>'<nav aria-label="Gift guides"><ul>'+SEO_PAGES.map(p=>'<li><a href="/'+p.slug+'">'+escapeHTML(p.label)+'</a></li>').join('')+'</ul></nav>';
function meta(html:string,title:string,description:string,canonical:string,noindex:boolean,schema?:unknown){
 const tags:Record<string,string>={'description':description,'robots':noindex?'noindex, follow':'index, follow','googlebot':noindex?'noindex, follow':'index, follow','twitter:title':title,'twitter:description':description};
 html=html.replace(/<title>[\s\S]*?<\/title>/,()=>'<title>'+escapeHTML(title)+'</title>');
 for(const [name,value] of Object.entries(tags))html=html.replace(new RegExp('<meta\\s+name="'+name+'"\\s+content="[^"]*"\\s*\\/>','i'),()=>'<meta name="'+name+'" content="'+escapeHTML(value)+'" />');
 for(const [property,value] of Object.entries({'og:title':title,'og:description':description,'og:url':canonical}))html=html.replace(new RegExp('<meta\\s+property="'+property+'"\\s+content="[^"]*"\\s*\\/>','i'),()=>'<meta property="'+property+'" content="'+escapeHTML(value)+'" />');
 html=html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,()=>'<link rel="canonical" href="'+escapeHTML(canonical)+'" />');
 if(schema)html=html.replace('</head>',()=>'<script type="application/ld+json" id="seo-page-jsonld">'+json(schema)+'</script></head>');
 return html;
}
export function renderSeo(template:string,path:string,products:Product[],hasPrivateParams=false){
 const guide=resolveGuide(path);const name=utility[path];const home=path==='/';
 if(!home&&!guide&&!name)return {status:404,noindex:true,html:'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Page not found | Perfect Gift AI</title></head><body><main><h1>Gift guide not found</h1><p><a href="/">Return to Perfect Gift AI</a></p>'+guideLinks()+'</main></body></html>'};
 let title=HOME_TITLE,description=HOME_DESCRIPTION,canonical=SITE+'/',noindex=!!name||hasPrivateParams,content='',schema:unknown;
 if(guide){
  title=guide.seoTitle;description=guide.metaDescription;canonical=guide.canonicalUrl;
  schema=guideSchema(guide);
  const matching=matchGuide(products,guide);
  content='<main class="max-w-5xl mx-auto p-6"><nav aria-label="Breadcrumb"><a href="/">Home</a> / '+escapeHTML(guide.label)+'</nav><h1>'+escapeHTML(guide.h1)+'</h1><p>'+escapeHTML(guide.subheading)+'</p><h2>'+escapeHTML(guide.introTitle)+'</h2>'+guide.introParagraphs.map(t=>'<p>'+escapeHTML(t)+'</p>').join('')+'<ul>'+guide.guidePoints.map(t=>'<li>'+escapeHTML(t.text)+'</li>').join('')+'</ul><p><a href="/gift-finder">Open the gift finder</a></p><h2>Matching catalogue ideas</h2>'+(matching.length?'<ul>'+matching.map(p=>'<li>'+escapeHTML(p.name)+' — '+escapeHTML(p.merchant)+'</li>').join('')+'</ul>':'<p>No matching catalogue items right now. Try a different guide.</p>')+'<p>Retailer prices and availability may change. Some links may earn us a commission.</p>'+guideLinks()+'</main>';
 }else if(home){
  schema={'@context':'https://schema.org','@type':'WebSite',name:'Perfect Gift AI',url:SITE+'/',publisher:{'@type':'Organization',name:'Perfect Gift AI',url:SITE+'/'}};
  content='<main class="max-w-5xl mx-auto p-6"><h1>Personalized Gift Ideas They&apos;ll Actually Love.</h1><p>'+escapeHTML(HOME_DESCRIPTION)+'</p><p><a href="/gift-finder">Start the gift finder</a> · <a href="/search">Browse gift ideas</a></p><h2>Explore by occasion, recipient and budget</h2>'+guideLinks()+'<p>Some links may be affiliate links. Check prices, stock and delivery directly with the retailer.</p></main>';
 }else{
  title=name+' | Perfect Gift AI';description='Use the '+name.toLowerCase()+' at Perfect Gift AI.';canonical=SITE+path;
  content='<main><h1>'+escapeHTML(name)+'</h1><p>Enable JavaScript to use this interactive tool.</p><p><a href="/">Return to gift guides</a></p></main>';
 }
 const html=meta(template,title,description,canonical,noindex,schema).replace('<div id="root"></div>',()=>'<div id="root">'+content+'</div>');
 return {status:200,noindex,html};
}
export function sitemapXml(){return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...SEO_PAGES.map(p=>'/'+p.slug)].map(p=>'<url><loc>'+SITE+p+'</loc></url>').join('')+'</urlset>';}
export const robotsText='User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\n\nSitemap: '+SITE+'/sitemap.xml\n';
