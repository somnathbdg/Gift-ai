import React, { useEffect, useMemo } from 'react';
import {
  Sparkles,
  ArrowRight,
  ExternalLink,
  Bookmark,
  Gift,
  CheckCircle2,
  Heart,
  Clock,
  ChevronRight,
  ShieldCheck,
  Compass,
  Star
} from 'lucide-react';
import { Product } from '../types';
import { trackClick } from '../services/api';
import { resolveGuide, matchGuide, guideSchema, SEO_PAGES } from '../seo/pages';

interface SeoCategoryPageProps {
  slug: string;
  recipient?: string;
  occasion?: string;
  budget?: string;
  products: Product[];
  savedProductIds: string[];
  onToggleSave: (product: Product) => void;
  onStartFinderWithPrefill: (prefill: { recipient?: string; occasion?: string; budget?: string }) => void;
  onOpenPersonalization: (product: Product) => void;
  onNavigateSeo: (slug: string, params?: any) => void;
}

export const SeoCategoryPage: React.FC<SeoCategoryPageProps> = ({
  slug,
  recipient,
  occasion,
  budget,
  products,
  savedProductIds,
  onToggleSave,
  onStartFinderWithPrefill,
  onOpenPersonalization,
  onNavigateSeo
}) => {
  const normalizedSlug = (slug || '').toLowerCase().replace(/^\/+|\/+$/g, '');

  const pageMeta = useMemo(() => resolveGuide(normalizedSlug) || SEO_PAGES[0], [normalizedSlug]);
  const matchingProducts = useMemo(() => matchGuide(products, pageMeta), [products, pageMeta]);

  useEffect(() => {
    document.title = pageMeta.seoTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageMeta.metaDescription);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', pageMeta.canonicalUrl);
    document.querySelector('meta[name="robots"]')?.setAttribute('content','index, follow');
    document.querySelector('meta[name="googlebot"]')?.setAttribute('content','index, follow');
    for(const [property,content] of Object.entries({'og:title':pageMeta.seoTitle,'og:description':pageMeta.metaDescription,'og:url':pageMeta.canonicalUrl})){
      document.querySelector('meta[property="'+property+'"]')?.setAttribute('content',content);
    }
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content',pageMeta.seoTitle);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content',pageMeta.metaDescription);
    let script=document.getElementById('seo-page-jsonld');
    if(!script){script=document.createElement('script');script.id='seo-page-jsonld';script.setAttribute('type','application/ld+json');document.head.appendChild(script);}
    script.textContent=JSON.stringify(guideSchema(pageMeta));
  },[pageMeta]);
  // Unrecognized client navigation must not render a duplicate indexable guide.
  if(!resolveGuide(normalizedSlug))return <section className="max-w-3xl mx-auto p-10"><h1>Gift guide not found</h1><p><a href="/">Return to the gift finder</a></p></section>;

  const handleProductClick = (product: Product) => {
    trackClick({
      type: product.affiliateUrl ? 'affiliate_click' : 'product_click',
      productId: product.id,
      asin: product.asin,
      source: `seo_${pageMeta.slug}`,
      occasion: occasion || pageMeta.occasionTarget,
      budget
    });

    const target = product.affiliateUrl || product.productUrl;
    window.open(target, '_blank', 'noopener,noreferrer');
  };

  const handleInternalNav = (targetSlug: string, params: any = {}) => {
    onNavigateSeo(targetSlug, params);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Crawlable Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center space-x-2 text-xs text-stone-500 font-medium">
          <li>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.location.assign('/');
              }}
              className="text-stone-600 hover:text-rose-700 transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <ChevronRight className="w-3 h-3 text-stone-400" />
          </li>
          <li className="text-rose-900 font-semibold truncate max-w-xs sm:max-w-md">
            {pageMeta.h1}
          </li>
        </ol>
      </nav>

      {/* Hero Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-semibold border border-rose-200 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-rose-700" />
          <span>{pageMeta.eyebrow}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
          {pageMeta.h1}
        </h1>

        <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed font-sans max-w-3xl mx-auto">
          {pageMeta.subheading}
        </p>

        {/* Dynamic CTA Launching AI Wizard with prefilled context */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() =>
              onStartFinderWithPrefill({
                recipient: recipient || pageMeta.recipientTarget,
                occasion: occasion || pageMeta.occasionTarget,
                budget: budget || pageMeta.budgetTarget
              })
            }
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-rose-700 hover:bg-rose-800 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
          >
            <Gift className="w-4 h-4 text-rose-200" />
            <span>Launch AI Concierge for {recipient || pageMeta.recipientTarget}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Editorial Gifting Advice Box (Unique to each category page) */}
      {pageMeta.introParagraphs.length > 0 && (
        <section className="mb-14 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/90 shadow-2xs">
          <div className="flex items-center gap-2.5 text-rose-800 font-semibold text-xs uppercase tracking-wider mb-2">
            <Compass className="w-4 h-4 text-rose-700" />
            <span>Curator's Buying Guide</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mb-4 tracking-tight">
            {pageMeta.introTitle}
          </h2>

          <div className="space-y-3 text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
            {pageMeta.introParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {pageMeta.guidePoints && pageMeta.guidePoints.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-stone-100">
              {pageMeta.guidePoints.map((point, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-stone-50 border border-stone-100">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-sm mb-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{point.title}</span>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Curated Products Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Gift ideas to explore
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
            Showing {matchingProducts.length} matching catalogue items. Check current prices and availability with the retailer.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Retailer offers may change</span>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
        {matchingProducts.length===0&&<p className="text-stone-600 col-span-full">No matching catalogue items right now. Try the gift finder or another guide for ideas.</p>}
        {matchingProducts.map(product => {
          const isSaved = savedProductIds.includes(product.id);
          const currencySymbol = product.currency === 'USD' ? '$' : '₹';
          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow group"
            >
              <div className="relative aspect-4/3 bg-stone-100 overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-stone-900/80 text-white text-[10px] font-semibold">
                  {product.merchant}
                </span>

                <button
                  onClick={() => onToggleSave(product)}
                  className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-colors ${
                    isSaved ? 'bg-rose-700 text-white' : 'bg-white/80 text-stone-700 hover:text-rose-700'
                  }`}
                  aria-label={isSaved ? 'Remove from saved' : 'Save gift idea'}
                  title={isSaved ? 'Remove from saved' : 'Save gift idea'}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                </button>

                <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-stone-900 text-xs font-bold shadow-xs">
                  {product.isPriceAvailable !== false && product.price > 0 ? 'Last recorded: ' + currencySymbol + product.price.toLocaleString('en-IN') : 'Check retailer price'}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
                    <span className="truncate max-w-[140px]">{product.category}</span>
                    {product.rating > 0 && (
                      <span className="text-amber-600 font-semibold flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        {product.rating}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif font-bold text-stone-900 text-sm mb-1.5 line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="text-xs text-stone-600 line-clamp-2 mb-3">
                    {product.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                  <button
                    onClick={() => handleProductClick(product)}
                    className="text-xs font-semibold text-rose-700 hover:text-rose-800 flex items-center gap-1 focus:outline-none"
                  >
                    <span>View Deal</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => onOpenPersonalization(product)}
                    className="text-xs text-stone-600 hover:text-stone-950 font-medium"
                  >
                    Personalize
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Crawlable Related Gift Guides Hub (Uses semantic <a href="..."> links) */}
      <section className="pt-10 border-t border-stone-200">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-4">
          Explore Related Gift Guides:
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {[
            { label: 'Birthday Gifts', slug: 'birthday-gifts', occasion: 'Birthday' },
            { label: 'Gifts for Wife', slug: 'gifts-for-wife', recipient: 'Wife' },
            { label: 'Gifts for Husband', slug: 'gifts-for-husband', recipient: 'Husband' },
            { label: 'Gifts for Mom', slug: 'gifts-for-mom', recipient: 'Mom' },
            { label: 'Gifts for Dad', slug: 'gifts-for-dad', recipient: 'Dad' },
            { label: 'Anniversary Gifts', slug: 'anniversary-gifts', occasion: 'Anniversary' },
            { label: 'Gifts Under ₹1,000', slug: 'gifts-under-1000', budget: '₹500–₹1,000' },
            { label: 'Gifts Under ₹2,000', slug: 'gifts-under-2000', budget: '₹1,000–₹2,000' }
          ].map(hub => {
            const isCurrent = normalizedSlug === hub.slug;
            return (
              <a
                key={hub.slug}
                href={`/${hub.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleInternalNav(hub.slug, hub);
                }}
                className={`px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors ${
                  isCurrent
                    ? 'border-rose-300 bg-rose-50 text-rose-900 font-semibold'
                    : 'border-stone-200 bg-stone-50 hover:bg-white text-stone-700 hover:text-rose-900 hover:border-stone-300'
                }`}
              >
                {hub.label} →
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};
