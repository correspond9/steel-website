import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Eye, Target } from 'lucide-react';
import { Gauge } from './animation-demo';
import { SiteFooter, SiteHeader } from './home-live';

/* About Us rebuilt from the live Get to Know Us page (steeldecor.co.in),
   excluding its contact form. Production text and photography throughout. */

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

function Hero() {
  return (
    <section className="hl-section al-hero">
      <div className="al-hero-grid">
        <Reveal>
          <p className="hl-eyebrow">Get to Know Us</p>
          <h1 className="al-hero-title">Your one-stop destination for all kinds of bespoke metal fabrication.</h1>
          <p className="al-intro">
            We are a full-time metal fabrication company in Mumbai, specializing in both interior and exterior
            metalwork. From cutting and welding to bending, forming, and surface coating — we’ve got you covered.
            With over a decade of experience, our skilled team ensures precision and craftsmanship in every project.
            Trust us to bring strength and style to your space with expert metal solutions under one roof.
          </p>
          <div className="ad-vars al-stats">
            <Gauge value={10} suffix="+" label="Years of experience" arc={1} />
            <Gauge value={150} suffix="+" label="Projects" arc={1} />
            <Gauge value={99} suffix="%" label="On-Time" arc={0.99} />
          </div>
        </Reveal>
        <Reveal className="al-hero-photo">
          <img src="/images/about-intro.jpg" alt="Steel Decor fabricated metalwork interior" loading="lazy" />
        </Reveal>
      </div>
    </section>
  );
}

function MissionVision() {
  const cards = [
    {
      icon: Target, title: 'Our Mission',
      text: 'We aim to craft high-quality metalwork that blends strength, precision, and style. From residential to industrial projects, we transform raw materials into durable and elegant solutions using advanced techniques and expert craftsmanship — exceeding expectations every time.',
    },
    {
      icon: Eye, title: 'Our Vision',
      text: 'To be the trusted leader in metal fabrication, known for excellence, creativity, and reliability. We aim to set new standards by combining advanced techniques with a customer-first approach, crafting timeless metalwork that embodies both strength and elegance.',
    },
  ];
  return (
    <section className="hl-section al-section-tight">
      <div className="al-mv-grid">
        {cards.map(({ icon: Icon, title, text }) => (
          <Reveal key={title} className="al-mv-card">
            <span className="al-mv-icon"><Icon size={26} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="al-wide">
        <img src="/images/about-wide.jpg" alt="Steel Decor metalwork showcase" loading="lazy" />
      </Reveal>
    </section>
  );
}

function Founder() {
  return (
    <section className="hl-section al-section-tight">
      <Reveal className="al-founder">
        <p className="hl-eyebrow">Our Founder</p>
        <h2>Founded by Ketan Dodia.</h2>
        <p>
          Our strength lies in our individuality. Founded by Ketan Dodia, Steel Decor brings together a focused
          team of specialists across steel fabrication, design, and project execution, all committed to delivering
          precise, high-quality metal solutions for every project.
        </p>
      </Reveal>
      <div className="al-team-grid">
        {[
          { img: '/images/about-team-1.jpg', name: 'Jaden Smith', role: 'Architect', alt: 'Jaden Smith, Architect' },
          { img: '/images/about-team-2.jpg', name: 'Jessica Kim', role: 'Photographer', alt: 'Jessica Kim, Photographer' },
        ].map((m) => (
          <Reveal key={m.name} className="al-team-card">
            <img src={m.img} alt={m.alt} loading="lazy" />
            <div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="hl-section al-section-tight">
      <Reveal className="al-testimonial">
        <div className="al-stars" aria-label="Rated 5 out of 5 stars">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="al-star" style={{ animationDelay: `${i * 160}ms` }}>★</span>
          ))}
        </div>
        <blockquote>“Steel Decor transformed our office with flawless metalwork—strong, stylish, and exactly on time.”</blockquote>
        <div className="al-testimonial-who">
          <img src="/images/about-avatar.jpg" alt="Close-up of a sleek metal staircase railing crafted with precision and polished to a smooth finish" loading="lazy" />
          <span>
            <b>Dipesh .K</b>
            <small>Benchmark Plus</small>
          </span>
        </div>
      </Reveal>
      <Reveal className="al-cta">
        <h2>Have a project in mind?</h2>
        <p>From a single gate to a complete interior fit-out, bring your idea to the team that will build it.</p>
        <a className="hl-btn-gold" href="/contact#enquiry">Start Your Project <ArrowRight size={16} /></a>
      </Reveal>
    </section>
  );
}

export function AboutLive() {
  return (
    <main className="home-live ad-vars about-live">
      <SiteHeader />
      <Hero />
      <MissionVision />
      <Founder />
      <Testimonial />
      <SiteFooter />
    </main>
  );
}
