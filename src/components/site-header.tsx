import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';

/* The one shared site header/footer used by every actual page
   (Home, About, Projects, Contact, Tables, Dining Tables, Product),
   so size, placement and contents are identical everywhere. */

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Our Projects', href: '/projects' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Contact', href: '/contact' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="hl-header">
      <a href="/" className="hl-logo" aria-label="Steel Decor — home">
        <img src="/images/steel-decor-logo.png" alt="Steel Decor" />
      </a>
      <nav className={`hl-nav${open ? ' is-open' : ''}`} aria-label="Main">
        {LINKS.map((l) => <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
      </nav>
      <a href="tel:+919867447907" className="hl-phone"><Phone size={16} /> +91 98674 47907</a>
      <button type="button" className="hl-menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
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
        {LINKS.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
      </nav>
      <p className="hl-footer-contact">
        <a href="mailto:k.dodia@steeldecor.co.in">k.dodia@steeldecor.co.in</a> · <a href="tel:+919867447907">+91 9867447907</a>
      </p>
      <p className="hl-copyright">Steel Decor © 2026. All rights reserved.</p>
    </footer>
  );
}
