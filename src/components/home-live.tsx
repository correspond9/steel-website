import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Mail, Menu, MessageCircle, Phone, Send, X } from 'lucide-react';
import { Gauge, HeroCanvas } from './animation-demo';
import { Fabrication3D } from './fabrication-3d';

/* Home page rebuilt from the live production site (steeldecor.co.in):
   production text and photography, fresh particle/3D animations and look. */

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`hl-reveal ${on ? 'is-in' : ''} ${className}`}>{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: 'Home', href: '/' },
    { label: 'Our Projects', href: '/projects' },
    { label: 'Process', href: '#process' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#project-initiation' },
  ];
  return (
    <header className="hl-header">
      <a href="/" className="hl-logo" aria-label="Steel Decor — home">
        <img src="/images/steel-decor-logo.png" alt="Steel Decor" />
      </a>
      <nav className={`hl-nav${open ? ' is-open' : ''}`} aria-label="Main">
        {links.map((l) => <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
      </nav>
      <a href="tel:+919867447907" className="hl-phone"><Phone size={16} /> +91 98674 47907</a>
      <button type="button" className="hl-menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hl-hero">
      <img className="hl-hero-bg" src="/images/home-hero-bg.jpg" alt="" aria-hidden="true" />
      <div className="hl-hero-shade" aria-hidden="true" />
      <div className="ad-vars hl-hero-canvas" aria-hidden="true"><HeroCanvas /></div>
      <div className="hl-hero-copy">
        <p className="hl-eyebrow">Steel Decor · Interior &amp; Exterior Metalwork</p>
        <h1>Bespoke Metalwork<br />Crafted to Last</h1>
        <p className="hl-hero-sub"><strong>Precision metal fabrication for interiors and exteriors, done right.</strong></p>
        <div className="hl-hero-actions">
          <a className="hl-btn-gold" href="#project-initiation">Start Project <ArrowRight size={17} /></a>
          <a className="hl-btn-ghost" href="/projects">View Portfolio</a>
        </div>
        <p className="hl-hero-hint">Move your mouse — the metal particles react · Click the scene to replay</p>
      </div>
    </section>
  );
}

function Masterpieces() {
  return (
    <section className="hl-section">
      <Reveal>
        <p className="hl-eyebrow">Crafting Luxury Masterpieces</p>
        <h2>Welded, bent and polished by hand.</h2>
      </Reveal>
      <div className="hl-gallery">
        <Reveal className="hl-gallery-main">
          <img src="/images/home-welding.jpg" alt="Close-up of a skilled craftsman welding intricate metal pieces in a workshop" loading="lazy" />
        </Reveal>
        <div className="hl-gallery-side">
          <Reveal>
            <img src="/images/home-staircase.jpg" alt="A sleek, modern metal staircase showcasing precise bends and smooth finishes" loading="lazy" />
          </Reveal>
          <Reveal>
            <img src="/images/home-plasma.jpg" alt="Close-up of a skilled worker using a plasma cutter on a steel sheet in a bright workshop" loading="lazy" />
          </Reveal>
          <a className="hl-btn-ghost hl-gallery-link" href="/projects">View Portfolio <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}

function Promise() {
  return (
    <section className="hl-section hl-promise">
      <Reveal className="hl-promise-copy">
        <p className="hl-eyebrow">Our Promise</p>
        <h2>Delivering precision and durability in every project, backed by over ten years’ experience.</h2>
        <a className="hl-btn-gold" href="#project-initiation">Free Quote <ArrowRight size={16} /></a>
      </Reveal>
      <div className="ad-vars hl-gauges">
        <Gauge value={150} suffix="+" label="Projects" arc={1} />
        <Gauge value={99} suffix="%" label="On-Time" arc={0.99} />
        <div className="hl-gauge-fallback">
          <strong>Luxury</strong>
          <span>Worldwide</span>
        </div>
      </div>
    </section>
  );
}

const PROCESS = [
  { no: '01', title: 'Conceptualize', lines: ['Polished to Perfection', 'Vision to Blueprint'] },
  { no: '02', title: 'Fabricate', lines: ['All kinds of technical work —', 'cutting, bending, welding & finishing'] },
  { no: '03', title: 'Finish', lines: ['Polished, coated and installed', 'to a lasting, flawless finish'] },
];
function Process() {
  return (
    <section className="hl-section" id="process">
      <Reveal>
        <p className="hl-eyebrow">How We Work</p>
        <h2>Conceptualize. Fabricate. Finish.</h2>
      </Reveal>
      <div className="hl-process-grid">
        {PROCESS.map((s, i) => (
          <Reveal key={s.title} className="hl-process-card">
            <span className="hl-process-no">{s.no}</span>
            <h3>{s.title}</h3>
            {s.lines.map((l) => <p key={l}>{l}</p>)}
            {i < PROCESS.length - 1 && <span className="hl-process-arrow" aria-hidden="true">→</span>}
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="hl-eyebrow hl-fab3d-label">Watch it happen — the full fabrication sequence in 3D</p>
        <Fabrication3D />
      </Reveal>
    </section>
  );
}

const SERVICES = [
  { title: 'Cutting & Bending', img: '/images/home-plasma.jpg', alt: 'Plasma cutting a steel sheet in a bright workshop', text: 'All kinds of cutting & bending: plasma, laser, guillotine, CNC press brake, pipe/tube bending.' },
  { title: 'Welding', img: '/images/home-service-welding.jpg', alt: 'Welder at work on a steel fabrication piece', text: 'All kinds of welding: structural, ornamental and everything in between.' },
  { title: 'Custom Designing', img: '/images/home-service-drawing.jpg', alt: 'Manufacturing drawings for a stainless steel table', text: 'Precision CAD layouts for all kinds of steel projects — custom gates, railings, furniture, doors.' },
  { title: 'Finishing & Installation', img: '/images/home-service-3.jpg', alt: 'Fabrication team assembling steelwork in a large workshop', text: 'All kinds of polished finishing and surface prep, along with expert on-site assembly.' },
  { title: 'Coating', img: '/images/home-service-1.jpg', alt: 'Worker spray-coating a fabricated steel panel', text: 'All kinds of coatings: powder coating, galvanizing, industrial painting, anti-corrosion treatments.' },
  { title: '24/7 Support', img: '/images/home-service-2.jpg', alt: 'Fabrication support at work', text: 'All kinds of emergencies and urgencies will be taken care of — 24/7 fabrication support.' },
];
function Services() {
  return (
    <section className="hl-section" id="services">
      <Reveal>
        <p className="hl-eyebrow">Our Services</p>
        <h2>Metal Fabrication of <em>All Kinds</em></h2>
      </Reveal>
      <div className="hl-services-grid">
        {SERVICES.map((s) => (
          <Reveal key={s.title} className="hl-service-card">
            <img src={s.img} alt={s.alt} loading="lazy" />
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Connect() {
  const [sent, setSent] = useState(false);
  return (
    <section className="hl-section hl-connect" id="project-initiation">
      <div className="hl-connect-grid">
        <Reveal>
          <p className="hl-eyebrow">Stay Connected</p>
          <h2>Get metalwork tips and insights.</h2>
          <p className="hl-connect-lead">Tell us about your project — a gate, a staircase, a full interior fit-out — and we will come back with a plan and a quote.</p>
          <div className="hl-contact-cards">
            <a href="mailto:k.dodia@steeldecor.co.in"><Mail size={18} /><span><b>Email</b>k.dodia@steeldecor.co.in</span></a>
            <a href="tel:+919867447907"><Phone size={18} /><span><b>Phone</b>+91 98674 47907</span></a>
            <a href="https://wa.me/919867447907" target="_blank" rel="noreferrer"><MessageCircle size={18} /><span><b>WhatsApp</b>Chat with our team</span></a>
          </div>
        </Reveal>
        <Reveal>
          <form
            className="hl-form"
            onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}
          >
            <label>Your Name*
              <input required name="name" autoComplete="name" placeholder="Your Name*" />
            </label>
            <label>Email Address
              <input required type="email" name="email" autoComplete="email" placeholder="Email Address" />
            </label>
            <label>Write to us
              <textarea required name="message" rows={5} placeholder="Write to us — tell us about your project" />
            </label>
            <button type="submit" className="hl-btn-gold" disabled={sent}>
              <Send size={16} /> {sent ? 'Thank you — we will be in touch' : 'Send Message'}
            </button>
            {sent && <p className="hl-form-done">Thank you! Your message has been received — we usually respond within one working day.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="hl-footer">
      <a href="/" className="hl-logo hl-logo-footer" aria-label="Steel Decor — home">
        <img src="/images/steel-decor-logo.png" alt="Steel Decor" />
      </a>
      <p>Reach out for custom metalwork solutions.</p>
      <nav aria-label="Footer">
        <a href="/">Home</a>
        <a href="/projects">Our Projects</a>
        <a href="#services">Services</a>
        <a href="#project-initiation">Contact</a>
      </nav>
      <p className="hl-footer-contact">
        <a href="mailto:k.dodia@steeldecor.co.in">k.dodia@steeldecor.co.in</a> · <a href="tel:+919867447907">+91 9867447907</a>
      </p>
      <p className="hl-copyright">Steel Decor © 2026. All rights reserved.</p>
    </footer>
  );
}

export function HomeLive() {
  return (
    <main className="home-live ad-vars">
      <Header />
      <Hero />
      <Masterpieces />
      <Promise />
      <Process />
      <Services />
      <Connect />
      <Footer />
    </main>
  );
}
