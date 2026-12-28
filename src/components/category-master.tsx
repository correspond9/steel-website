import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, ChevronUp, ChevronDown, ChevronRight, ChevronLeft, PlayCircle, Play, Search, Heart, ShoppingBag, Home, Gem, ShieldCheck, Leaf, Layers, Atom, Disc, ArrowDownUp, Palette, Building, Sparkles, CheckCircle2, Crown, Slash, Droplet, ConciergeBell, Building2, Sofa, UtensilsCrossed, Martini, MessagesSquare, MonitorSmartphone, Truck, Film, Quote, Star, Download, MessageCircle, Recycle, PenTool, Mouse } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { applicationTabs, categoryPhotos as p, comparisonMaterials, comparisonRows, processSteps, signatureFinishes, specColours, specifications, subcategories, tableFaqs } from '@/lib/category';
import { Constellation } from '@/components/animation-demo';

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`cm-reveal ${on ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}
function Brand() { return <div className="cm-brand"><span>SteelX <em>Decor</em><sup>®</sup></span><small>PREMIUM SS PVD INTERIORS</small></div>; }
function Crumbs() { return <nav className="cm-crumbs" aria-label="Breadcrumb"><Link to="/"><Home aria-label="Home" /></Link><span>/</span><span>Collections</span><span>/</span><b>Tables</b></nav>; }
function Line() { return <span className="cm-line" />; }
const finishClass = (i: number) => `cm-finish cm-finish-${i}`;
const SECTIONS = 10;

export function CategoryMaster() {
  const [active, setActive] = useState(1);
  const [tab, setTab] = useState(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [video, setVideo] = useState(false);
  const [contact, setContact] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [finish, setFinish] = useState(0);
  const finishRow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-cm-section]'));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset['cmSection'])); }), { rootMargin: '-45% 0px -45% 0px' });
    els.forEach((el) => io.observe(el)); return () => io.disconnect();
  }, []);
  const go = (n: number) => { const all = Array.from(document.querySelectorAll<HTMLElement>('[data-cm-section]')); const target = all.find((el) => Number(el.dataset['cmSection']) >= n) ?? all[all.length - 1]; target?.scrollIntoView({ behavior: 'smooth' }); };
  const step = (d: number) => { const nums = Array.from(document.querySelectorAll<HTMLElement>('[data-cm-section]')).map((el) => Number(el.dataset['cmSection'])); const i = nums.indexOf(active); const n = nums[Math.min(Math.max(i + d, 0), nums.length - 1)]; if (n) go(n); };
  const tabData = applicationTabs[tab] ?? applicationTabs[0]!;
  const tabIcons = [Home, ConciergeBell, ShoppingBag, Building2];
  const useIcons = [Sofa, UtensilsCrossed, Martini];
  const stepIcons = [MessagesSquare, MonitorSmartphone, Layers, Truck];
  const specIcons = [Layers, Atom, Disc, ArrowDownUp, Palette, Building];
  const qualityIcons = [ShieldCheck, Slash, Droplet, Palette, Sparkles, Gem];

  return <main className="category-master">
    <header className="cm-header">
      <Brand />
      <nav aria-label="Main"><Link to="/">Home</Link><button className="cm-on" onClick={() => go(5)}>Collections <ChevronDown /></button><Link to="/about-us">Custom</Link><Link to="/projects">Projects</Link><Link to="/about-us">About</Link></nav>
      <div className="cm-tools"><button aria-label="Search" onClick={() => go(5)}><Search /></button><button aria-label="Wishlist"><Heart /></button><button aria-label="Cart" onClick={() => setContact(true)}><ShoppingBag /></button></div>
    </header>

    {/* 01 Hero */}
    <section className="cm-hero" data-cm-section="1">
      <img src={p.hero} alt="Gold SS PVD dining table with cream chairs" className="cm-hero-photo" />
      <div className="cm-hero-copy">
        <Reveal><nav className="cm-mini-crumbs"><Link to="/">Home</Link><ChevronRight /> <span>Tables</span></nav></Reveal>
        <Reveal delay={100}><p className="cm-kicker">THE TABLES COLLECTION</p><h1>Tables</h1></Reveal>
        <Reveal delay={200}><p>A versatile collection of SS PVD tables that blend structural elegance, lasting durability and contemporary design for refined interiors.</p></Reveal>
        <Reveal delay={300} className="cm-actions"><button className="cm-gold" onClick={() => go(5)}>Explore Subcategories <ArrowUpRight /></button><button className="cm-outline" onClick={() => setVideo(true)}><PlayCircle /> Watch Collection</button></Reveal>
      </div>
      <div className="cm-hero-rail"><span>01</span><i /><span>04</span><button aria-label="Previous section" onClick={() => step(-1)}><ChevronUp /></button><button aria-label="Next section" onClick={() => step(1)}><ChevronDown /></button></div>
    </section>
    <div className="cm-function-strip">
      <div className="cm-function-label">EXPLORE <br />TABLES BY <br />FUNCTION<Line /></div>
      {subcategories.map((s, i) => <Reveal key={s.name} delay={i * 60} className="cm-function"><button onClick={() => setPreview(s.name)}><img src={s.image} alt="" /><span>{s.name}</span><ArrowRight /></button></Reveal>)}
    </div>

    {/* 02 Insight */}
    <section className="cm-insight" data-cm-section="2">
      <img src={p.insight} alt="Close-up of a brushed gold SS PVD table top" className="cm-insight-photo" />
      <div className="cm-insight-copy">
        <Reveal><p className="cm-eyebrow">MATERIAL INSIGHT <Line /></p><h2>What are<br /><span className="cm-gold-text">SS PVD Tables?</span></h2><Line /></Reveal>
        <Reveal delay={120}><p>SS PVD Tables are premium furniture crafted from stainless steel, enhanced with Physical Vapour Deposition (PVD) — an advanced, eco-conscious coating technology that bonds a luxurious, long-lasting finish to the metal. The result is a table that combines sculptural beauty, exceptional durability, and modern sophistication for refined spaces worldwide.</p></Reveal>
        <div className="cm-insight-grid">{[[Gem, '8× Higher', 'Surface Hardness'], [ShieldCheck, 'Lasting', 'Colour & Shine'], [Leaf, 'Eco-Conscious', 'PVD Process'], [Layers, 'Premium SS', 'Construction']].map(([Icon, a, b], i) => { const I = Icon as typeof Gem; return <Reveal key={String(a)} delay={200 + i * 80} className="cm-glass cm-insight-card"><I /><span>{String(a)}<br />{String(b)}</span></Reveal>; })}</div>
      </div>
    </section>

    {/* 03 Technical specifications */}
    <section className="cm-section cm-specs" data-cm-section="3">
      <img src={p.specTop} alt="" className="cm-spec-top" />
      <Crumbs />
      <Reveal><h2 className="cm-title">Technical Specifications</h2><Line /><p className="cm-lead">Detailed specifications for SteelX Decor tables — premium materials, advanced finishes, and versatile options built for enduring performance and modern luxury.</p></Reveal>
      <div className="cm-spec-layout">
        <Reveal className="cm-table-wrap"><table className="cm-spec-table"><thead><tr><th>Specification</th><th>Details</th><th><Sparkles /> Highlights</th></tr></thead><tbody>
          {specifications.map((s, i) => { const I = specIcons[i] ?? Layers; return <tr key={s.name}><th scope="row"><I /> {s.name}</th><td>{s.details || <div className="cm-colour-row">{specColours.map((c, j) => <span key={c}><i className={finishClass([0, 4, 1, 3, 2][j] ?? 0)} />{c}</span>)}</div>}</td><td><CheckCircle2 /> {s.highlight}</td></tr>; })}
        </tbody></table></Reveal>
        <Reveal delay={150} className="cm-spec-side"><img src={p.specSwirl} alt="Brushed PVD gold base detail" /><blockquote><b>Technical Note</b>All tables are crafted using premium SS PVD technology with customizable sizes, tops, and finishes to meet project requirements.</blockquote></Reveal>
      </div>
    </section>

    {/* 04 Palette */}
    <section className="cm-section cm-palette" data-cm-section="4">
      <Reveal className="cm-palette-copy"><p className="cm-eyebrow">SIGNATURE FINISHES</p><h2>A Palette of<br />PVD Excellence</h2><p>Sophisticated metallic finishes that elevate every space, engineered for beauty, strength and long-lasting performance.</p></Reveal>
      <div className="cm-swatches" ref={finishRow}>{signatureFinishes.map((f, i) => <Reveal key={f} delay={i * 80}><button className={`cm-swatch ${finish === i ? 'is-on' : ''}`} aria-pressed={finish === i} onClick={() => setFinish(i)}><i className={finishClass(i)} /><span>{f}</span></button></Reveal>)}</div>
      <button className="cm-round cm-palette-next" aria-label="Next finish" onClick={() => setFinish((finish + 1) % signatureFinishes.length)}><ChevronRight /></button>
      <div className="cm-advantages"><p className="cm-eyebrow">KEY ADVANTAGES</p>{[[Crown, 'Premium Aesthetics'], [ShieldCheck, 'Scratch & Wear Resistant'], [Droplet, 'Corrosion Protection'], [Layers, 'Long-Lasting PVD Finish'], [PenTool, 'Custom Designs'], [Recycle, 'Sustainable & Recyclable']].map(([Icon, t], i) => { const I = Icon as typeof Gem; return <Reveal key={String(t)} delay={i * 60}><I /><span>{String(t)}</span></Reveal>; })}</div>
    </section>

    {/* 05 Subcategories */}
    <section className="cm-section cm-subs" id="cm-subcategories" data-cm-section="5">
      <Reveal><p className="cm-counter">SECTION 05 / 10 <i /></p><h2 className="cm-title">Explore Table <span className="cm-gold-text">Subcategories</span></h2><Line /><p className="cm-lead">Discover our complete range of SS PVD tables, thoughtfully curated for every space and purpose.</p></Reveal>
      <div className="ad-vars" style={{ margin: '34px 0 44px' }}><Constellation /></div>
      <div className="cm-sub-grid">{subcategories.map((s, i) => <Reveal key={s.name} delay={(i % 3) * 100}><button className="cm-sub-card" onClick={() => setPreview(s.name)}><img src={s.image} alt={s.name} /><span>{s.name}</span><ArrowRight /></button></Reveal>)}</div>
    </section>

    {/* 06 Material comparison */}
    <section className="cm-section cm-compare" data-cm-section="6">
      <img src={p.sheets} alt="Gold, silver, black and bronze PVD steel samples" className="cm-sheets" />
      <Reveal className="cm-compare-copy"><h2 className="cm-title">Material<br />Comparison</h2><Line /><p className="cm-lead">A clear, at-a-glance comparison to help you choose the right material for a table that matches your space, usage, and long-term expectations.</p></Reveal>
      <Reveal className="cm-table-wrap"><table className="cm-compare-table"><thead><tr><th>Quality</th>{comparisonMaterials.map((m, i) => <th key={m.name} className={i === 0 ? 'cm-best' : ''}>{i === 0 && <Crown />}{m.name}{m.note && <small>{m.note}</small>}</th>)}</tr></thead><tbody>
        {comparisonRows.map((r, i) => { const I = qualityIcons[i] ?? Gem; return <tr key={r.quality}><th scope="row"><I /> {r.quality}</th>{r.cells.map(([n, t], j) => <td key={j} className={j === 0 ? 'cm-best' : ''}><span className="cm-dots" aria-label={`${n} of 5`}>{[0, 1, 2, 3, 4].map((d) => <i key={d} className={d < n ? 'on' : ''} />)}</span>{t}</td>)}</tr>; })}
      </tbody></table></Reveal>
      <Reveal className="cm-advantage"><h3>The SteelX Decor Advantage</h3><p>SS PVD tables combine the strength of stainless steel with a durable, colour-stable PVD finish — delivering <b>superior</b> performance, lasting beauty, and a truly <b>premium presence</b> in modern spaces.</p></Reveal>
    </section>

    {/* 07 Applications */}
    <section className="cm-section cm-apps" data-cm-section="7">
      <Reveal className="cm-center"><p className="cm-eyebrow cm-eyebrow-lines">APPLICATIONS</p><h2 className="cm-title">Where Our Tables Belong</h2><p className="cm-lead">Versatile, durable, and refined — our SS PVD tables elevate spaces across residential, hospitality, retail, and commercial environments.</p></Reveal>
      <div className="cm-tabs" role="tablist">{applicationTabs.map((t, i) => { const I = tabIcons[i] ?? Home; return <button key={t.name} role="tab" aria-selected={tab === i} className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}><I /> {t.name}</button>; })}</div>
      <div className="cm-app-stage">
        <img src={p.application} alt="Gold SS PVD table in a modern living room" key={tab} />
        <div className="cm-app-copy" key={tabData.name}><p className="cm-eyebrow">{tabData.name.toUpperCase()}</p><Line /><h3>{tabData.title[0]}<br />{tabData.title[1]}</h3><p>{tabData.text}</p><div className="cm-uses">{tabData.uses.map((u, i) => { const I = useIcons[i] ?? Sofa; return <span key={u}><I />{u}</span>; })}</div></div>
      </div>
    </section>

    {/* 09 Craftsmanship */}
    <section className="cm-section cm-craft" data-cm-section="9">
      <Crumbs />
      <div className="cm-craft-head"><Reveal><h2 className="cm-title">Craftsmanship &amp; Process</h2><Line /></Reveal><Reveal delay={100}><p>From consultation to installation, every table is crafted with precision, advanced PVD technology, and an uncompromising eye for detail.</p></Reveal></div>
      <div className="cm-craft-grid">
        <Reveal className="cm-video"><button onClick={() => setVideo(true)} aria-label="Play The Making of a SteelX Decor Table"><img src={p.process} alt="Craftsman polishing a PVD table top" /><span className="cm-play"><Play /></span></button><div className="cm-video-cap"><b><Film /> The Making of a SteelX Decor Table</b><span>Design · Fabrication · PVD Finishing · Installation</span><em>03:24</em></div></Reveal>
        <ol className="cm-steps">{processSteps.map((s, i) => { const I = stepIcons[i] ?? Layers; return <Reveal key={s.title} delay={i * 120}><li><span className="cm-node" /><span className="cm-step-icon"><I /></span><div><h3><small>0{i + 1}.</small> {s.title}</h3><p>{s.text}</p></div></li></Reveal>; })}</ol>
      </div>
    </section>

    {/* 10 Reviews & FAQs */}
    <section className="cm-section cm-reviews" data-cm-section="10">
      <div className="cm-review-top">
        <Reveal><p className="cm-eyebrow">REVIEWS &amp; FAQS <Line /></p><h2 className="cm-title">Loved by<br />Design-Conscious<br />Spaces</h2><p className="cm-lead">Hear from our clients, get quick answers, and take the next step toward your ideal table.</p></Reveal>
        {[{ q: '“An absolute statement piece. The finish, proportions and craftsmanship are exceptional — it elevates our entire space.”', n: 'Priya Mehta', r: 'INTERIOR DESIGNER', img: p.priya }, { q: '“Premium quality and a flawless finish. The table is sculptural, durable, and exactly what our project needed.”', n: 'Arjun Khanna', r: 'ARCHITECT', img: p.arjun }].map((t, i) => <Reveal key={t.n} delay={100 + i * 120} className="cm-glass cm-review"><Quote /><p>{t.q}</p><footer><img src={t.img} alt={t.n} /><div><b>{t.n}</b><small>{t.r}</small><span aria-label="5 stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}</span></div></footer></Reveal>)}
      </div>
      <div className="cm-faq-wrap">
        <Reveal><p className="cm-eyebrow">FAQS <Line /></p><h2 className="cm-title">Common<br />Questions</h2><p className="cm-lead">Find quick answers to help you choose, customize, and care for your SteelX Decor table.</p></Reveal>
        <div className="cm-faqs">{tableFaqs.map((f, i) => <Reveal key={f.q} delay={i * 80} className={`cm-faq ${faq === i ? 'is-open' : ''}`}><button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>{f.q}<ChevronDown /></button>{faq === i && <p>{f.a}</p>}</Reveal>)}</div>
      </div>
      <Reveal className="cm-catalogue"><img src={p.catalogue} alt="SteelX Decor Tables Catalogue" /><div><p className="cm-eyebrow">EXPLORE MORE</p><h3>Download Our Catalogue</h3><p>Discover the complete Tables collection, finishes, and customization options.</p></div><div className="cm-actions"><button className="cm-gold" disabled title="Catalogue file has not been supplied"><Download /> Download Catalogue <ArrowRight /></button><button className="cm-outline" onClick={() => setContact(true)}><MessageCircle /> Request Quote <ArrowRight /></button></div></Reveal>
    </section>

    <div className="cm-progress"><span><b>{String(active).padStart(2, '0')}</b> / {SECTIONS}</span><i><em style={{ width: `${(active / SECTIONS) * 100}%` }} /></i></div>
    {active <= 2 && <div className="cm-scroll-hint" aria-hidden><Mouse />Scroll to Explore</div>}
    <div className="cm-step-buttons"><button className="cm-round" aria-label="Previous section" onClick={() => step(-1)}><ChevronLeft /></button><button className="cm-round cm-round-on" aria-label="Next section" onClick={() => step(1)}><ChevronRight /></button></div>

    <Dialog open={video} onOpenChange={setVideo}><DialogContent className="cm-dialog"><DialogTitle>The Making of a SteelX Decor Table</DialogTitle><DialogDescription>The process video has not been supplied yet. Here is a still from the workshop.</DialogDescription><img src={p.process} alt="Workshop still" /></DialogContent></Dialog>
    <Dialog open={contact} onOpenChange={setContact}><DialogContent className="cm-dialog"><DialogTitle>Request a Quote</DialogTitle><DialogDescription>Talk to our team about your table project.</DialogDescription><div className="cm-actions"><a className="cm-gold" href="tel:+919876543210">Call +91 98765 43210</a><a className="cm-outline" href="mailto:contact@steelxdecor.com?subject=Tables%20quote">Email us</a></div></DialogContent></Dialog>
    <Dialog open={preview !== null} onOpenChange={(o) => { if (!o) setPreview(null); }}><DialogContent className="cm-dialog"><DialogTitle>{preview}</DialogTitle><DialogDescription>SS PVD {preview?.toLowerCase()} in six signature finishes, made to your size and top.</DialogDescription><img src={subcategories.find((s) => s.name === preview)?.image} alt={preview ?? ''} /><div className="cm-actions"><button className="cm-gold" onClick={() => { setPreview(null); setContact(true); }}>Request Quote <ArrowRight /></button></div></DialogContent></Dialog>
  </main>;
}
