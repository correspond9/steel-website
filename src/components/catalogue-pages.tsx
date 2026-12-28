import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Download, CalendarDays, Gem, Layers, CircleDot, Globe, Search, User, Heart, ShoppingBag } from 'lucide-react';
import { categoriesOf, collections, liveCategories, liveSubcategories, type CollectionSlug, type SitemapRow } from '@/lib/sitemap';
import hero from '@/assets/collection-hero.jpg.asset.json';
import catalogue from '@/assets/collection-catalogue.jpg.asset.json';
import b0 from '@/assets/collection-band-0.jpg.asset.json';
import b1 from '@/assets/collection-band-1.jpg.asset.json';
import b2 from '@/assets/collection-band-2.jpg.asset.json';
import b3 from '@/assets/collection-band-3.jpg.asset.json';
import b4 from '@/assets/collection-band-4.jpg.asset.json';
import b5 from '@/assets/collection-band-5.jpg.asset.json';
import b6 from '@/assets/collection-band-6.jpg.asset.json';
import b7 from '@/assets/collection-band-7.jpg.asset.json';

const bands = [b0, b1, b2, b3, b4, b5, b6, b7].map((b) => b.url);
const other = (c: CollectionSlug): CollectionSlug => (c === 'ss-pvd-furniture' ? 'ss-pvd-architectural' : 'ss-pvd-furniture');
const palette = [['Champagne Gold', 'is-champagne'], ['Rose Gold', 'is-rose'], ['Silver', 'is-silver'], ['Black Titanium', 'is-black'], ['Antique Brass', 'is-brass'], ['Bronze', 'is-bronze']];

function Reveal({ children, className = '', as: Tag = 'section' }: { children: React.ReactNode; className?: string; as?: 'section' | 'div' }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`cp-reveal ${inView ? 'is-in' : ''} ${className}`}>{children}</Tag>;
}

function Shell({ crumbs, children }: { crumbs: { label: string; href?: string }[]; children: React.ReactNode }) {
  return <main className="catalogue-pages">
    <header className="cp-header"><a href="/" className="cp-brand">STEELX DÉCOR<small>SS PVD ARCHITECTURAL FURNITURE</small></a>
      <nav aria-label="Main"><a href="/ss-pvd-furniture">Furniture</a><a href="/ss-pvd-architectural">Architectural</a><a href="/projects">Projects</a><a href="/about-us">About</a><a href="/contact">Contact</a></nav>
      <div className="cp-icons" aria-hidden="true"><Search /><User /><Heart /><ShoppingBag /></div></header>
    <nav className="cp-crumbs" aria-label="Breadcrumb">{crumbs.map((c, i) => <span key={c.label}>{i > 0 && ' / '}{c.href ? <a href={c.href}>{c.label}</a> : <b>{c.label}</b>}</span>)}</nav>
    {children}
    <footer className="cp-footer"><div><a href="/" className="cp-brand">STEELX DÉCOR<small>SS PVD ARCHITECTURAL FURNITURE</small></a></div>
      <div><b>Furniture</b>{categoriesOf('ss-pvd-furniture').slice(0, 8).map((c) => <a key={c.slug} href={`/ss-pvd-furniture/${c.slug}`}>{c.name}</a>)}</div>
      <div><b><a href="/ss-pvd-architectural">Architectural</a></b><a href="/projects">Projects</a><a href="/about-us">About</a><a href="/contact">Contact</a></div>
      <form className="cp-subscribe" onSubmit={(e) => { e.preventDefault(); (e.currentTarget.querySelector('input') as HTMLInputElement).value = ''; }}><b>Subscribe for Design Updates</b><span><input type="email" required placeholder="Enter your email" aria-label="Email" /><button aria-label="Subscribe"><ArrowRight /></button></span></form>
      <p>© 2026 SteelX Décor. All rights reserved.</p></footer>
  </main>;
}

export function CollectionPage({ collection }: { collection: CollectionSlug }) {
  const info = collections[collection];
  const cats = categoriesOf(collection);
  const subs = cats.reduce((n, c) => n + c.subcategories.length, 0);
  const noun = collection === 'ss-pvd-furniture' ? 'furniture' : 'architectural';
  return <Shell crumbs={[{ label: 'Home', href: '/' }, { label: info.title }]}>
    <section className="cp-hero" style={{ backgroundImage: `url(${hero.url})` }}>
      <div className="cp-hero-copy"><p className="cp-eyebrow">THE COLLECTION</p><h1>{info.title.replace(' Collection', '')}<br />Collection</h1>
        <p>A curated range of stainless steel PVD {noun} that unites sculptural design, architectural precision and enduring luxury for distinguished interiors worldwide.</p>
        <a className="cp-gold" href="#categories">EXPLORE ALL CATEGORIES <ArrowRight /></a></div>
    </section>
    <Reveal className="cp-stats"><div><Gem /><span><b>{cats.length}</b>{collection === 'ss-pvd-furniture' ? 'Furniture' : 'Architectural'} Categories</span></div><div><Layers /><span><b>{subs}</b>Subcategories</span></div><div><CircleDot /><span><b>6</b>PVD Signature Finishes</span></div><div><Globe /><span><b>Architectural Grade</b>For Global Projects & Luxury Interiors</span></div></Reveal>
    <div id="categories">{cats.map((c, i) => {
      const live = liveCategories.includes(`${collection}/${c.slug}`);
      return <Reveal key={c.slug} className={`cp-band ${i % 2 ? 'is-flip' : ''}`}>
        <a href={`/${collection}/${c.slug}`} className="cp-band-photo"><img src={bands[i % bands.length]} alt={c.name} loading="lazy" /></a>
        <div className="cp-band-copy"><p className="cp-eyebrow">{String(i + 1).padStart(2, '0')} — {c.name.toUpperCase()}</p><h2>{c.name}</h2>
          <p>Refined SS PVD {c.name.toLowerCase()} in Gold, Rose Gold and Silver, crafted for residential, hospitality and commercial spaces.</p>
          <a className="cp-link" href={`/${collection}/${c.slug}`}>EXPLORE {c.name.toUpperCase()} <ArrowRight /></a>{!live && <span className="cp-tag"><Clock /> Coming soon</span>}</div>
        <ul className="cp-tiles">{c.subcategories.map((s, j) => <li key={s.slug}><a href={`/${collection}/${c.slug}/${s.slug}`}><span className="cp-tile-img" style={{ backgroundImage: `url(${bands[(i + j) % bands.length]})` }}><em>{s.code}</em></span><span>{s.name}</span>{liveSubcategories.includes(`${collection}/${c.slug}/${s.slug}`) && <i className="cp-dot" title="Live" />}</a></li>)}</ul>
      </Reveal>;
    })}</div>
    <Reveal className="cp-palette"><div><p className="cp-eyebrow">SIGNATURE FINISHES</p><h2>Palette of PVD Excellence</h2></div><p>A refined range of ultra-durable, aesthetically rich PVD finishes that bring distinctive character, longevity and a signature luxury to every piece.</p>
      <ul>{palette.map(([n, cls]) => <li key={n}><span className={`cp-swatch ${cls}`} />{n}</li>)}</ul></Reveal>
    <Reveal className="cp-cta"><img src={catalogue.url} alt="SteelX Décor catalogue" loading="lazy" /><div><p className="cp-eyebrow">BRING YOUR VISION TO LIFE</p><h2>Download Catalogue or Get a Consultation</h2><p>Explore the full {info.title}, finishes and customisation options, or connect with our design team for project-specific guidance.</p>
      <div className="cp-actions"><button className="cp-gold" disabled title="Catalogue file not supplied yet">DOWNLOAD CATALOGUE <Download /></button><a className="cp-outline" href="/contact"><CalendarDays /> BOOK A CONSULTATION</a></div>
      <a className="cp-link" href={`/${other(collection)}`}>View {collections[other(collection)].title} <ArrowRight /></a></div></Reveal>
  </Shell>;
}

export function ComingSoonCategory({ collection, name, slug, subcategories }: { collection: CollectionSlug; name: string; slug: string; subcategories: SitemapRow[] }) {
  return <Shell crumbs={[{ label: 'Home', href: '/' }, { label: collections[collection].title, href: `/${collection}` }, { label: name }]}>
    <section className="cp-intro"><span className="cp-tag"><Clock /> Coming soon</span><h1>{name}</h1><p>This category page is being prepared and will follow the category master template. Browse its subcategories below.</p></section>
    <section className="cp-list">{subcategories.map((s) => <a key={s.slug} href={`/${collection}/${slug}/${s.slug}`} className="cp-row"><span><b>{s.name}</b><small>{s.code} · {s.designs} designs</small></span><ArrowRight /></a>)}</section>
  </Shell>;
}

type Design = { id: string; name: string; slug: string };
export function ComingSoonSubcategory({ row, designs }: { row: SitemapRow; designs: Design[] }) {
  const base = `/${row.collection}/${row.categorySlug}/${row.slug}`;
  return <Shell crumbs={[{ label: 'Home', href: '/' }, { label: collections[row.collection].title, href: `/${row.collection}` }, { label: row.category, href: `/${row.collection}/${row.categorySlug}` }, { label: row.name }]}>
    <section className="cp-intro cp-soon"><span className="cp-tag"><Clock /> Coming soon</span><h1>{row.name}</h1><p>{row.designs} designs in Gold, Rose Gold and Silver PVD are on their way. This page will follow the sub category master template.</p><div className="cp-actions"><a className="cp-gold" href="/contact">Enquire now <ArrowRight /></a><a className="cp-link" href={`/${row.collection}/${row.categorySlug}`}>Back to {row.category}</a></div></section>
    <section className="cp-designs">{designs.map((d) => <div key={d.id} className="cp-design"><small>{d.id}</small><b>{d.name}</b><span>{[['gold', 'Gold'], ['rose-gold', 'Rose Gold'], ['silver', 'Silver']].map(([k, l]) => <a key={k} href={`${base}/${k}-ss-pvd-${d.slug}`}>{l}</a>)}</span></div>)}</section>
  </Shell>;
}

export function ComingSoonProduct({ row, product }: { row: SitemapRow; product: { id: string; name: string; finish: string; finishKey: string; slug: string } }) {
  const base = `/${row.collection}/${row.categorySlug}/${row.slug}`;
  return <Shell crumbs={[{ label: 'Home', href: '/' }, { label: collections[row.collection].title, href: `/${row.collection}` }, { label: row.category, href: `/${row.collection}/${row.categorySlug}` }, { label: row.name, href: base }, { label: product.id }]}>
    <section className="cp-intro cp-soon"><span className="cp-tag"><Clock /> Coming soon</span><p className="cp-eyebrow" style={{ marginTop: 16 }}>{product.id} · {product.finish.toUpperCase()} SS PVD</p><h1>{product.name}</h1><p>This product page will follow the product page master template.</p>
      <div className="cp-actions">{[['gold', 'Gold'], ['rose-gold', 'Rose Gold'], ['silver', 'Silver']].map(([k, l]) => k === product.finishKey ? <span key={k} className="cp-tag is-live">{l}</span> : <a key={k} className="cp-tag" href={`${base}/${k}-ss-pvd-${product.slug}`}>{l}</a>)}</div>
      <div className="cp-actions"><a className="cp-gold" href="/contact">Enquire now <ArrowRight /></a><a className="cp-link" href={base}>Back to {row.name}</a></div></section>
  </Shell>;
}

export function NotFoundCatalogue() {
  return <Shell crumbs={[{ label: 'Home', href: '/' }]}><section className="cp-intro"><h1>Page not found</h1><p>This collection page doesn't exist.</p><a className="cp-link" href="/ss-pvd-furniture">Browse SS PVD Furniture <ArrowRight /></a></section></Shell>;
}
