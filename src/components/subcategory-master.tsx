import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Search, Bookmark, SlidersHorizontal, Table2, Layers, Scissors, ShieldCheck, LayoutGrid, List, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { filterKeys, filterTables, optionsFor, subPhotos as p, type DiningTable, type TableFilters } from '@/lib/subcategory';

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.1 }); io.observe(el); return () => io.disconnect(); }, []);
  return <div ref={ref} className={`sc-reveal ${on ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
const labels: Record<(typeof filterKeys)[number], string> = { design: 'Design Form', shape: 'Shape', seating: 'Seating', top: 'Top Material', finish: 'Finish' };
const sorts = ['Featured', 'Name A–Z'] as const;
const heroSlides = 3;

function Select({ label, value, options, onChange }: { label: string; value: string | undefined; options: string[]; onChange: (v: string | undefined) => void }) {
  return <label className="sc-select"><span className="sr-only">{label}</span><select aria-label={label} value={value ?? ''} onChange={(e) => onChange(e.target.value || undefined)}><option value="">{label}</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select><ChevronDown /></label>;
}

export function SubcategoryMaster() {
  const [filters, setFilters] = useState<TableFilters>({});
  const [sort, setSort] = useState<(typeof sorts)[number]>('Featured');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [slide, setSlide] = useState(0);
  const [open, setOpen] = useState<DiningTable | null>(null);
  const [quote, setQuote] = useState(false);
  const list = filterTables(filters, sort);
  const set = (k: (typeof filterKeys)[number], v: string | undefined) => setFilters((f) => { const n = { ...f }; if (v) n[k] = v; else delete n[k]; return n; });
  const toShop = () => document.getElementById('sc-shop')?.scrollIntoView({ behavior: 'smooth' });
  const active = Object.keys(filters).length > 0;

  return <main className="subcategory-master">
    <header className="sc-header">
      <div className="sc-brand">STEELX DÉCOR<sup>®</sup><small>SS PVD ARCHITECTURAL FURNITURE</small></div>
      <nav aria-label="Main"><Link to="/product-page-master-template">Products <ChevronDown /></Link><a href="/ss-pvd-furniture">Collections</a><Link to="/projects">Applications <ChevronDown /></Link><Link to="/about-us">Customisation</Link><Link to="/contact">Resources <ChevronDown /></Link><Link to="/about-us">About</Link></nav>
      <div className="sc-tools"><button aria-label="Search" onClick={toShop}><Search /></button><button aria-label="Saved"><Bookmark /></button></div>
    </header>

    <section className="sc-hero">
      <img src={p.hero} alt="Fluted gold SS PVD round dining table with marble top" className="sc-hero-photo" />
      <div className="sc-hero-copy">
        <Reveal><nav className="sc-crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <a href="/ss-pvd-furniture">SS PVD Furniture</a> / <a href="/ss-pvd-furniture/tables">Tables</a> / <span>Dining Tables</span></nav></Reveal>
        <Reveal delay={100}><h1>Dining Tables</h1><p className="sc-sub">Sculptural SS PVD Dining Tables<br />for Refined Living &amp; Entertaining</p></Reveal>
        <Reveal delay={200}><p>A curated collection of stainless steel PVD dining tables that combine architectural presence, everyday durability and timeless elegance.</p></Reveal>
        <Reveal delay={300} className="sc-actions"><button className="sc-gold" onClick={toShop}>Explore Collection <ArrowRight /></button><button className="sc-outline" onClick={() => setQuote(true)}>Request a Quote</button></Reveal>
      </div>
      <div className="sc-slider"><button aria-label="Previous" onClick={() => setSlide((slide + heroSlides - 1) % heroSlides)}><ChevronLeft /></button>{Array.from({ length: heroSlides }, (_, i) => <button key={i} className={slide === i ? 'is-on' : ''} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`}>0{i + 1}</button>)}<button aria-label="Next" onClick={() => setSlide((slide + 1) % heroSlides)}><ChevronRight /></button></div>
    </section>

    <Reveal className="sc-filterbar">
      <span className="sc-filter-title"><SlidersHorizontal /> Filter &amp; Discover</span>
      {filterKeys.map((k) => <Select key={k} label={labels[k]} value={filters[k]} options={optionsFor(k)} onChange={(v) => { set(k, v); }} />)}
      <Select label="Sort: Featured" value={sort === 'Featured' ? undefined : sort} options={['Name A–Z']} onChange={(v) => setSort(v === 'Name A–Z' ? 'Name A–Z' : 'Featured')} />
    </Reveal>

    <section className="sc-about">
      <img src={p.swirl} alt="" className="sc-swirl" />
      <Reveal className="sc-about-copy"><p className="sc-eyebrow">ABOUT THE COLLECTION</p><h2>What are SS PVD Dining Tables?</h2><p>Premium dining tables crafted in stainless steel with Physical Vapour Deposition (PVD) finish — a high-performance, decorative surface that delivers rich metallic colours, superior durability and lasting elegance for modern dining spaces.</p><a href="/ss-pvd-furniture/tables" className="sc-outline sc-small">Know More About SS PVD <ArrowRight /></a></Reveal>
      <div className="sc-stats">{[[Table2, '50', 'Dining Table Designs'], [Layers, '6+', 'PVD Finishes'], [Scissors, 'Endless', 'Customisation Options'], [ShieldCheck, '15+ Years', 'Finish Performance']].map(([I, n, t], i) => { const Icon = I as typeof Table2; return <Reveal key={String(t)} delay={i * 90} className="sc-stat"><Icon /><div><b>{String(n)}</b><span>{String(t)}</span></div></Reveal>; })}</div>
    </section>

    <section className="sc-shop" id="sc-shop">
      <Reveal className="sc-shop-head"><div><p className="sc-eyebrow">THE COLLECTION</p><h2>Shop Dining Tables</h2></div><button className="sc-link" onClick={() => setFilters({})}>View All Dining Tables <ArrowRight /></button></Reveal>
      <div className="sc-quick">
        <Select label="All Designs" value={filters.design} options={optionsFor('design')} onChange={(v) => set('design', v)} />
        <Select label="Shape" value={filters.shape} options={optionsFor('shape')} onChange={(v) => set('shape', v)} />
        <Select label="Finish" value={filters.finish} options={optionsFor('finish')} onChange={(v) => set('finish', v)} />
        <Select label="Capacity" value={filters.seating} options={optionsFor('seating')} onChange={(v) => set('seating', v)} />
        {active && <button className="sc-clear" onClick={() => setFilters({})}><X /> Clear</button>}
        <div className="sc-views"><button aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><LayoutGrid /></button><button aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}><List /></button></div>
      </div>
      {list.length === 0 ? <p className="sc-empty">No dining tables match these filters. <button onClick={() => setFilters({})}>Clear filters</button></p> :
        <div className={`sc-grid ${view === 'list' ? 'is-list' : ''} ${active || sort !== 'Featured' ? 'is-plain' : ''}`}>{list.map((t, i) => <Reveal key={t.code} delay={(i % 3) * 90} className="sc-card-wrap"><button className="sc-card" onClick={() => setOpen(t)}><img src={t.image} alt={t.name} /><span className="sc-card-text"><b>{t.code}</b><small>{t.name.toUpperCase()}</small>{view === 'list' && <em>{t.shape} · {t.seating} · {t.finish}</em>}</span><ArrowRight className="sc-arrow" /></button></Reveal>)}</div>}
    </section>

    <Dialog open={open !== null} onOpenChange={(o) => { if (!o) setOpen(null); }}><DialogContent className="sc-dialog"><DialogTitle>{open?.code} {open?.name}</DialogTitle><DialogDescription>{open?.shape} · {open?.seating} · {open?.top} top · {open?.finish}</DialogDescription>{open && <img src={open.image} alt={open.name} />}<div className="sc-actions"><Link to="/product-page-master-template" className="sc-gold">View Product <ArrowRight /></Link><button className="sc-outline" onClick={() => { setOpen(null); setQuote(true); }}>Request a Quote</button></div></DialogContent></Dialog>
    <Dialog open={quote} onOpenChange={setQuote}><DialogContent className="sc-dialog"><DialogTitle>Request a Quote</DialogTitle><DialogDescription>Talk to our team about your dining table.</DialogDescription><div className="sc-actions"><a className="sc-gold" href="tel:+919876543210">Call +91 98765 43210</a><a className="sc-outline" href="mailto:contact@steelxdecor.com?subject=Dining%20table%20quote">Email us</a></div></DialogContent></Dialog>
  </main>;
}
