/* oxlint-disable next/no-html-link-for-pages -- This is a Vite multi-page site, not Next.js. */
import React, { useMemo, useState } from 'react';
import ReactDOM from 'react-dom/client';
import {
  ArrowLeft,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import {
  contactPhoneDisplay,
  contactPhoneHref,
  productEnquiryHref,
  whatsappHref,
} from './site-config';
import './styles.css';

type Category = 'all' | 'rudraksha' | 'stones' | 'yantras' | 'wood';
type Availability = 'available' | 'reserved' | 'sold';

type Product = {
  id: string;
  published: boolean;
  order: number;
  name: string;
  category: Exclude<Category, 'all'>;
  detail: string;
  description: string;
  image: string;
  alt: string;
  price: string;
  availability: Availability;
  tag: string;
  note?: string;
  photoOnEnquiry?: boolean;
};

const filters: { value: Category; label: string }[] = [
  { value: 'all', label: 'All pieces' },
  { value: 'rudraksha', label: 'Rudrakshas' },
  { value: 'stones', label: 'Stones & bracelets' },
  { value: 'yantras', label: 'Yantras' },
  { value: 'wood', label: 'Sacred wood' },
];

const productFiles = import.meta.glob('../content/products/*.json', {
  eager: true,
  import: 'default',
});

const products = (Object.values(productFiles) as Product[])
  .filter((product) => product.published)
  .sort((left, right) => left.order - right.order);

const categoryLabels: Record<Exclude<Category, 'all'>, string> = {
  rudraksha: 'Rudraksha',
  stones: 'Stone & bracelet',
  yantras: 'Yantra',
  wood: 'Sacred wood',
};

const availabilityLabels: Record<Availability, string> = {
  available: 'Available',
  reserved: 'Reserved',
  sold: 'Sold',
};

const enquiryLabels: Record<Availability, string> = {
  available: 'Enquire',
  reserved: 'Join waitlist',
  sold: 'Find similar',
};

function initialCategory(): Category {
  const requestedCategory = new URLSearchParams(window.location.search).get('category');
  return filters.some((filter) => filter.value === requestedCategory)
    ? (requestedCategory as Category)
    : 'all';
}

function Brand() {
  return (
    <span className="flex items-center gap-3">
      <span className="brand-mark" aria-hidden="true">
        {/* The official emblem is an exact supplied vector asset. */}
        {/* oxlint-disable-next-line next/no-img-element */}
        <img src="../rudramsha-emblem.svg" alt="" className="brand-emblem" />
      </span>
      <span>
        <span className="block font-serif text-[19px] leading-none tracking-[0.08em]">RUDRAMSHA</span>
        <span className="mt-1 block text-[8px] font-medium uppercase tracking-[0.34em] text-gold">Divine Elements</span>
      </span>
    </span>
  );
}

function Catalog() {
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory);
  const visibleProducts = useMemo(
    () => products.filter((product) => activeCategory === 'all' || product.category === activeCategory),
    [activeCategory],
  );

  return (
    <main className="catalog-page">
      <header className="catalog-header pt-[72px]">
        <div className="site-header px-4 sm:px-8 lg:px-12">
          <nav className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between text-cream" aria-label="Catalogue navigation">
            <a href="../" aria-label="Return to Rudramsha home"><Brand /></a>
            <div className="hidden items-center gap-8 text-[10px] font-semibold uppercase tracking-[0.17em] text-cream/65 lg:flex">
              <a className="nav-link" href="../#collection">Collection</a>
              <a className="nav-link" href="../#essentials">Rudraksha 101</a>
              <a className="nav-link text-gold" href="./">Catalogue</a>
            </div>
            <div className="nav-actions">
              <a href="../" className="nav-catalog"><ArrowLeft className="size-3.5" /> Home</a>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="nav-whatsapp">
                <MessageCircle className="size-4" strokeWidth={1.7} /><span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>

        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="catalog-hero-copy">
            <p className="eyebrow"><span />The current edit</p>
            <h1 className="catalog-title">Objects of nature.<br /><em>Chosen with care.</em></h1>
            <p className="catalog-intro">Explore a considered selection of Rudrakshas, stone bracelets, natural stones, sacred wood, and yantras. Every enquiry begins with the individual piece—its character, details, and present availability.</p>
          </div>
        </div>
      </header>

      <section className="catalog-shell" aria-labelledby="catalogue-heading">
        <div className="catalog-toolbar">
          <div>
            <p id="catalogue-heading" className="section-kicker">Browse the collection</p>
            <fieldset className="filter-list mt-5">
              <legend className="sr-only">Filter products by category</legend>
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  className="filter-button"
                  aria-pressed={activeCategory === filter.value}
                  onClick={() => setActiveCategory(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </fieldset>
          </div>
          <p className="result-count" aria-live="polite">
            <SlidersHorizontal className="size-3.5" />
            {visibleProducts.length} {visibleProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-image">
                {/* Static catalogue images are pre-compressed WebP assets in this Vite site. */}
                {product.photoOnEnquiry ? (
                  <p className="product-photo-pending">Photo on enquiry</p>
                ) : (
                  // oxlint-disable-next-line next/no-img-element
                  <img src={`../catalog/${product.image}`} width="900" height="1125" loading="lazy" alt={product.alt} />
                )}
                <span className="product-badge">{product.tag} · {categoryLabels[product.category]}</span>
                <span className={`product-stock product-stock-${product.availability}`}>
                  {availabilityLabels[product.availability]}
                </span>
              </div>
              <div className="product-copy">
                <p className="product-meta">{product.detail}</p>
                <h2>{product.name}</h2>
                <p className="product-description">{product.description}</p>
                {product.note && <p className="product-note">{product.note}</p>}
                <div className="product-actions">
                  <div>
                    <span className="product-price-label">{product.price ? 'Indicative price' : 'Price'}</span>
                    <strong className="product-price">{product.price || 'On enquiry'}</strong>
                  </div>
                  <a
                    href={productEnquiryHref(product.name, product.price)}
                    target="_blank"
                    rel="noreferrer"
                    className="product-enquire"
                    aria-label={`Enquire about ${product.name} on WhatsApp`}
                  >
                    <MessageCircle className="size-3.5" /> {enquiryLabels[product.availability]}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="catalog-note"><strong>Catalogue note:</strong> Items marked <strong>Old</strong> are earlier sample entries retained temporarily and may be removed. Product images represent the design and character of a piece; material colour, pattern, bead arrangement, and size can vary by batch. Rudraksha renders are illustrative: the actual natural face count, formation, origin, and supporting authenticity documentation must be checked for the individual bead. Product names and traditional intentions do not promise medical, financial, academic, relationship, pregnancy, or other outcomes.</p>
      </section>

      <footer className="catalog-footer px-5 pb-9 pt-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-9 border-b border-cream/12 pb-10 md:flex-row md:items-end">
            <a href="../"><Brand /></a>
            <div className="flex flex-wrap gap-x-7 gap-y-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-cream/48">
              <a className="footer-link" href="../#collection">Collection</a>
              <a className="footer-link" href="../#essentials">Rudraksha 101</a>
              <a className="footer-link" href="./">Catalogue</a>
              <a className="footer-link" href={contactPhoneHref}>{contactPhoneDisplay}</a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 pt-7 text-[9px] uppercase tracking-[0.16em] text-cream/30 sm:flex-row">
            <p>© {new Date().getFullYear()} Rudramsha Divine Elements</p>
            <p>Authenticity · Discernment · Reverence</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Catalog />
  </React.StrictMode>,
);
