import { useState } from 'react';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { HeroCanvas } from './animation-demo';

/* Home page rebuilt from the live production site (steeldecor.co.in).
   Currently only the above-the-fold hero: the sections that used to line up
   below it on the production site (masterpieces, promise, process, services,
   contact) are being rebuilt as separate pages one by one. */

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: 'Home', href: '/' },
    { label: 'Our Projects', href: '/projects' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Contact', href: '/contact' },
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
          <a className="hl-btn-gold" href="/contact#enquiry">Start Project <ArrowRight size={17} /></a>
          <a className="hl-btn-ghost" href="/projects">View Portfolio</a>
        </div>
        <p className="hl-hero-hint">Move your mouse — the metal particles react · Click the scene to replay</p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="hl-footer">
      <a href="/" className="hl-logo hl-logo-footer" aria-label="Steel Decor — home">
        <img src="/images/steel-decor-logo.png" alt="Steel Decor" />
      </a>
      <p>Reach out for custom metalwork solutions.</p>
      <nav aria-label="Footer">
        <a href="/">Home</a>
        <a href="/projects">Our Projects</a>
        <a href="/about-us">About Us</a>
        <a href="/contact">Contact</a>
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
      <SiteHeader />
      <Hero />
    </main>
  );
}
