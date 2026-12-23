import type { Product } from '../types';
export const SITE = 'https://shop.todkart.com';
export const HOME_TITLE = 'Personalized Gift Ideas for Every Occasion in India | Perfect Gift AI';
export const HOME_DESCRIPTION = 'Find thoughtful gift ideas for birthdays, anniversaries, family and friends. Explore by recipient, interests and budget, then compare current offers at the retailer.';
type Page = {
 slug:string; label:string; seoTitle:string; metaDescription:string; h1:string; eyebrow:string;
 subheading:string; introTitle:string; introParagraphs:string[]; guidePoints:{title:string;text:string}[];
 recipientTarget:string; occasionTarget:string; budgetTarget?:string; canonicalUrl:string;
 relationships?:string[]; occasions?:string[]; maxPrice?:number;
};
type Detail = {slug:string;label:string;intro:string;ideas:string[];recipient?:string;occasion?:string;relationships?:string[];occasions?:string[];maxPrice?:number;budget?:string};
const defs: Detail[] = [
 {slug:'birthday-gifts',label:'Birthday Gift Ideas',intro:'A personal birthday gift starts with what they enjoy, not their age alone. Think about a hobby, a milestone or something they use every week.',ideas:['A personalised photo frame or memory book for a sentimental person','A useful accessory for a hobby they already enjoy','A small gift plus a handwritten note when the budget is limited'],occasion:'Birthday',occasions:['birthday']},
 {slug:'gifts-for-wife',label:'Gifts for Wife',intro:'Choose something that reflects your shared memories or makes her everyday life more enjoyable. Consider her preferences and avoid assuming every partner likes the same gifts.',ideas:['A photo keepsake from a shared memory','A wellness accessory or a book she has been wanting','A thoughtful note with a small celebration plan'],recipient:'Wife',relationships:['wife','partner','couple','her','women']},
 {slug:'gifts-for-husband',label:'Gifts for Husband',intro:'Start with his interests: a hobby, travel routine, music, reading or practical everyday need. A useful gift can be as meaningful as a personalised one.',ideas:['A desk or charging accessory compatible with his devices','A travel organiser or wallet if he travels','A keepsake that marks an important date'],recipient:'Husband',relationships:['husband','partner','couple','him','men']},
 {slug:'gifts-for-mom',label:'Gifts for Mom',intro:'Choose a gift that respects your mother’s tastes and gives her time for something she enjoys. Consider practical needs, hobbies and personal memories.',ideas:['A family photo frame or personalised keepsake','A tea or reading accessory for her downtime','An item for a hobby such as gardening or cooking'],recipient:'Mom',relationships:['mom','mother','family','parents','women']},
 {slug:'gifts-for-dad',label:'Gifts for Dad',intro:'A thoughtful gift for Dad can celebrate an everyday routine, a favourite pastime or a family memory. Check what he already owns before choosing an upgrade.',ideas:['A useful travel accessory or organiser','A book or hobby tool matched to his interests','A framed family picture and a sincere note'],recipient:'Dad',relationships:['dad','father','family','parents','men']},
 {slug:'anniversary-gifts',label:'Anniversary Gift Ideas',intro:'An anniversary celebrates a shared journey. Choose something connected to a memory, a tradition or a new experience you can enjoy together.',ideas:['A custom frame with a meaningful photo','A set that encourages a shared activity at home','A simple keepsake paired with a heartfelt anniversary message'],occasion:'Anniversary',occasions:['anniversary']},
 {slug:'gifts-for-boyfriend',label:'Gifts for Boyfriend',intro:'Consider his actual hobbies, favourite colours and everyday needs rather than generic romantic gifts. A present that fits his lifestyle is often appreciated.',ideas:['A useful gadget accessory with the right compatibility','A hobby-related accessory or book','A keepsake celebrating a shared memory'],recipient:'Boyfriend',relationships:['boyfriend','partner','couple','him','men']},
 {slug:'gifts-for-girlfriend',label:'Gifts for Girlfriend',intro:'Choose a gift around her interests and your shared moments. Think about the occasion and how well you know her preferences before choosing personal items.',ideas:['A personalised frame or creative keepsake','A useful accessory in her favourite style','A journal, craft item or book for her favourite hobby'],recipient:'Girlfriend',relationships:['girlfriend','partner','couple','her','women']},
 {slug:'gifts-for-friend',label:'Gifts for Friends',intro:'The best friendship gifts show that you remember something specific about the person. Pick a useful or fun item that fits the way you spend time together.',ideas:['A desk accessory or planner for a busy friend','A hobby-related or creative item','A small keepsake with an inside joke or personal note'],recipient:'Friend',relationships:['friend','friends','best friend','colleague']},
 {slug:'gifts-under-500',label:'Gift Ideas Under ₹500',intro:'A ₹500 budget is enough for a small, personal gesture. Include any delivery cost in your budget and recheck the retailer price before ordering.',ideas:['A small photo frame or stationery item','A practical everyday accessory','A small gift matched to a specific hobby'],maxPrice:500,budget:'Under ₹500'},
 {slug:'gifts-under-1000',label:'Gift Ideas Under ₹1,000',intro:'With up to ₹1,000, balance usefulness with a personal touch. Compare the full delivered cost and choose a single thoughtful item rather than several fillers.',ideas:['A desk or travel accessory','A personalised keepsake or journal','A small item paired with a handwritten message'],maxPrice:1000,budget:'₹500–₹1,000'},
 {slug:'gifts-under-2000',label:'Gift Ideas Under ₹2,000',intro:'A ₹2,000 budget offers room for a more substantial gift. Think about quality, compatibility and returns rather than paying for unnecessary extras.',ideas:['A useful tech or lifestyle accessory','A coordinated keepsake or home gift','A hobby kit chosen for their skill level'],maxPrice:2000,budget:'₹1,000–₹2,000'},
 {slug:'gifts-under-5000',label:'Gift Ideas Under ₹5,000',intro:'With up to ₹5,000, prioritise a gift the recipient will actually use. Check product details, retailer terms and delivery dates before committing.',ideas:['An upgrade for a hobby or daily routine','A personalised gift or coordinated set','A carefully selected practical accessory'],maxPrice:5000,budget:'₹2,000–₹5,000'},
 {slug:'diwali-festive',label:'Diwali & Festive Gift Ideas',intro:'Festive gifts can combine practical usefulness with celebration. Think about household preferences and shareable items, and check delivery dates around the festival.',ideas:['Decorative home accessories suited to their space','A useful serving or kitchen gift','A thoughtful keepsake with festive wishes'],occasion:'Diwali & Festive',occasions:['diwali','festive','festival']},
 {slug:'housewarming',label:'Housewarming Gift Ideas',intro:'For a new home, choose items that help the recipient settle in. Consider the available space and their decorating preferences before buying decorative pieces.',ideas:['A useful home organiser or serving item','A low-maintenance decorative accessory','A personalised home keepsake or frame'],occasion:'Housewarming',occasions:['housewarming','new home']},
 {slug:'just-because',label:'Just Because Gift Ideas',intro:'A gift does not need a milestone. A small item connected to their interests can be a wonderful way to show appreciation on an ordinary day.',ideas:['A small surprise for a familiar hobby','A favourite book or practical accessory','A personal note alongside a simple keepsake'],occasion:'Just Because',occasions:['just because','everyday','thank you','appreciation']},
 {slug:'valentines-day',label:'Valentine’s Day Gift Ideas',intro:'A thoughtful Valentine’s gift can be romantic, playful or practical depending on the relationship. Choose something that reflects your understanding of the recipient.',ideas:['A memory frame or personalised keepsake','A small accessory linked to a shared interest','A heartfelt note with a gift they can use'],occasion:"Valentine's Day",occasions:["valentine's day",'valentines day','valentine']}
];
export const SEO_PAGES: Page[] = defs.map(d=>({
 slug:d.slug,label:d.label,seoTitle:d.label+' in India | Perfect Gift AI',
 metaDescription:d.intro.length<=156?d.intro:d.intro.slice(0,156).replace(/\s+\S*$/,'').replace(/[.,;:]$/,'')+'.',
 h1:d.label,eyebrow:'Gift guide',subheading:d.intro,introTitle:'How to choose '+d.label.toLowerCase(),
 introParagraphs:[d.intro,'Use these ideas as a starting point. Product prices, availability and delivery can change; confirm details on the retailer’s website before buying.'],
 guidePoints:d.ideas.map((text,i)=>({title:['Personal fit','Everyday usefulness','Thoughtful details'][i],text})),
 recipientTarget:d.recipient||'Partner',occasionTarget:d.occasion||'Birthday',budgetTarget:d.budget,
 canonicalUrl:SITE+'/'+d.slug,relationships:d.relationships,occasions:d.occasions,maxPrice:d.maxPrice
}));
const aliases:Record<string,string>={birthday:'birthday-gifts',wife:'gifts-for-wife',husband:'gifts-for-husband','valentine\'s-day':'valentines-day','diwali-&-festive':'diwali-festive','mother\'s-day':'gifts-for-mom','father\'s-day':'gifts-for-dad'};
export function resolveGuide(input:string){let s:string;try{s=decodeURIComponent(input).toLowerCase().replace(/^\/+|\/+$/g,'')}catch{return undefined}return SEO_PAGES.find(p=>p.slug===(aliases[s]||s))}
export function matchGuide(products:Product[],page:Page){
 const norm=(v:string)=>v.toLowerCase().trim().replace(/[’]/g,"'");
 const relevant=(a:string[]|undefined,b:string[])=> (a||[]).some(x=>b.some(y=>norm(x)===norm(y)));
 return products.filter(p=>p.status==='active'&&p.reviewStatus!=='rejected'&&!p.isDemo&&
  (!page.relationships||relevant([...(p.relationships||[]),...(p.recipientTags||[])],page.relationships))&&
  (!page.occasions||relevant([...(p.occasions||[]),...(p.occasionTags||[])],page.occasions))&&
  (page.maxPrice===undefined||(p.currency==='INR'&&p.isPriceAvailable!==false&&Number.isFinite(p.price)&&p.price>0&&p.price<=page.maxPrice))
 ).slice(0,16);
}
export function guideSchema(page:Page){
 return {'@context':'https://schema.org','@graph':[
 {'@type':'CollectionPage',name:page.h1,description:page.metaDescription,url:page.canonicalUrl,publisher:{'@type':'Organization',name:'Perfect Gift AI',url:SITE+'/'}},
 {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:SITE+'/'},{'@type':'ListItem',position:2,name:page.label,item:page.canonicalUrl}]}
 ]};
}
