import { ArrowRight } from 'lucide-react';
import { HeroCanvas } from './animation-demo';
import { SiteHeader } from './site-header';

export { SiteFooter } from './site-header';

/* Home page rebuilt from the live production site (steeldecor.co.in).
   Currently only the above-the-fold hero: the sections that used to line up
   below it on the production site (masterpieces, promise, process, services,
   contact) are being rebuilt as separate pages one by one. */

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

export function HomeLive() {
  return (
    <main className="home-live ad-vars">
      <SiteHeader />
      <Hero />
    </main>
  );
}
