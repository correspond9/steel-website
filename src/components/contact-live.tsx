import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Check, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { SiteFooter, SiteHeader } from './site-header';

/* Contact page — rebuilt in the fresh Steel Decor look using the production
   Stay Connected section (form, email, phone, WhatsApp, LinkedIn) only. */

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

const EMAIL = 'k.dodia@steeldecor.co.in';
const PHONE_DISPLAY = '+91 9867447907';
const PHONE_TEL = '+919867447907';

function ContactHero() {
  return (
    <section className="hl-section cl-hero">
      <Reveal>
        <p className="hl-eyebrow">Contact · Stay Connected</p>
        <h1 className="cl-title">Reach out for custom<br />metalwork solutions.</h1>
        <p className="cl-lead">
          From a single gate to a complete interior fit-out, tell us about your project and our team
          will come back with a plan and a quote.
        </p>
      </Reveal>
    </section>
  );
}

function ContactBody() {
  const [sent, setSent] = useState(false);
  const cards = [
    { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: Phone, label: 'Phone', value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with our team', href: 'https://wa.me/919867447907' },
    { icon: Linkedin, label: 'LinkedIn', value: 'Steel Decor', href: 'https://www.linkedin.com/company/the-steel-decor/' },
  ];
  return (
    <section className="hl-section cl-body" id="enquiry">
      <div className="cl-grid">
        <Reveal className="cl-cards">
          <p className="hl-eyebrow">Direct Lines</p>
          <div className="cl-card-list">
            {cards.map(({ icon: Icon, label, value, href }) => (
              <a key={label} className="cl-card" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
                <span className="cl-card-icon"><Icon size={20} /></span>
                <span>
                  <b>{label}</b>
                  {value}
                </span>
                <ArrowRight size={16} className="cl-card-arrow" />
              </a>
            ))}
          </div>
          <div className="cl-note">
            <MapPin size={16} />
            <span>Full-time metal fabrication company in Mumbai — working on interior and exterior projects across India.</span>
          </div>
        </Reveal>
        <Reveal>
          <form
            className="cl-form"
            onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}
          >
            <p className="hl-eyebrow">Write to us</p>
            <label>Your Name*
              <input required name="name" autoComplete="name" placeholder="Your Name*" />
            </label>
            <label>Email Address*
              <input required type="email" name="email" autoComplete="email" placeholder="Email Address*" />
            </label>
            <label>Requirements*
              <textarea required name="message" rows={5} placeholder="Tell us about your project and requirements" />
            </label>
            <button type="submit" className="hl-btn-gold cl-submit">
              {sent ? <Check size={17} /> : <Send size={16} />}
              {sent ? 'Message sent — thank you' : 'Send Message'}
            </button>
            {sent && <p className="cl-sent">Thank you! Your message has been received — we will get back to you soon.</p>}
            <p className="cl-privacy">We use your details only to respond to this enquiry.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactLive() {
  return (
    <main className="home-live ad-vars contact-live">
      <SiteHeader />
      <ContactHero />
      <ContactBody />
      <SiteFooter />
    </main>
  );
}
