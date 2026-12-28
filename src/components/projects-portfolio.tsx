import { useState, type ReactNode } from 'react';
import { ArrowRight, ArrowLeft, BedDouble, Building2, CalendarDays, Flower2, Home, Images, Mail, Phone, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { completedProjects, projectPhotos as photos, projectStatistics } from '@/lib/projects';
import { Gauge } from '@/components/animation-demo';

/* Our Projects — rebuilt from the live steeldecor.co.in/our-projects page in the
   premium portfolio look. Project names and photographs are kept as separate
   groups: we do not caption any photo as belonging to a specific project. */

function Brand() { return <div className="pp-brand">STEELX DÉCOR<sup>®</sup><small>SS PVD ARCHITECTURAL FURNITURE</small></div>; }
function Eyebrow({ children }: { children: ReactNode }) { return <div className="pp-eyebrow">{children}<span /></div>; }
function Heading({ eyebrow, children, description }: { eyebrow: string; children: ReactNode; description?: string }) { return <div className="pp-heading"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{children}</h2></div>{description && <p>{description}</p>}</div>; }
function Action({ children, onClick, gold = false, disabled = false }: { children: ReactNode; onClick?: () => void; gold?: boolean; disabled?: boolean }) { return <Button variant="ghost" className={`pp-action ${gold ? 'gold-button' : 'pp-outline'}`} onClick={onClick} disabled={disabled} title={disabled ? 'Catalogue file has not been supplied' : undefined}>{children}<ArrowRight /></Button>; }
const sectors = [
  { name: 'Hospitality', icon: BedDouble, image: photos.hotel, description: 'Hotels, Resorts, & Guest Spaces' },
  { name: 'Residential', icon: Home, image: photos.residence, description: 'Luxury Homes, Villas, & Penthouses' },
  { name: 'Corporate', icon: Building2, image: photos.office, description: 'Offices, Boardrooms, & Workspaces' },
  { name: 'Lifestyle', icon: Flower2, image: photos.lounge, description: 'Clubs, Wellness Centres, & Premium Lounges' },
];
const GALLERY_IMAGES = [
  '/images/project-indiabulls-1.jpg', '/images/project-indiabulls-2.jpg', '/images/project-indiabulls-3.jpg', '/images/project-indiabulls-4.jpg',
  '/images/project-staircase.jpg', '/images/project-work-1.jpg', '/images/project-work-2.jpg',
  '/images/project-finastra-1.jpg', '/images/project-finastra-2.jpg', '/images/project-finastra-3.jpg', '/images/project-finastra-4.jpg',
  '/images/project-doha-1.jpg', '/images/project-doha-2.jpg', '/images/project-doha-3.jpg',
  '/images/project-villa-1.jpg', '/images/project-villa-2.jpg', '/images/project-commercial-1.jpg', '/images/project-commercial-2.jpg',
];

export function ProjectsPortfolio() {
  const [contact, setContact] = useState<string | null>(null);
  const [testimonialImage, setTestimonialImage] = useState(0);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  const testimonials = [photos.testimonial, photos.lounge, photos.residence];
  return <main className="projects-portfolio">
    <section className="pp-hero pp-band"><img className="pp-hero-photo" src="/images/project-finastra-1.jpg" alt="Bespoke metalwork interior by Steel Decor" /><div className="pp-inner"><Brand /><div className="pp-hero-copy"><Eyebrow>PROJECTS & PORTFOLIO</Eyebrow><h1>Our Projects<br /><em>It is our work that makes us stand out.</em></h1><span className="pp-short-line" /><p>Bespoke metal fabrication for corporate offices, commercial spaces and residences — from Mumbai to Hyderabad and Pune.</p><Action gold onClick={() => scrollTo('past-projects')}>Explore Signature Projects</Action></div></div></section>

    <section className="pp-band" id="past-projects"><div className="pp-inner">
      <Heading eyebrow="PAST PROJECTS" description="A selection of the companies and spaces we have built for over the years.">Our Work, <em>By Name.</em></Heading>
      <div className="pp-name-list">
        {completedProjects.map((item, i) => (
          <div className="pp-name-row" key={item.name}>
            <span className="pp-name-index">{String(i + 1).padStart(2, '0')}</span>
            <h3>{item.name}</h3>
            <span className="pp-name-city">{item.location}</span>
          </div>
        ))}
      </div>
    </div></section>

    <section className="pp-band" id="gallery"><div className="pp-inner">
      <Heading eyebrow="GALLERY" description="Photographs from our fabrication work — offices, workspaces, staircases and interiors across India.">From Our <em>Workshop & Sites.</em></Heading>
      <div className="pp-gallery-grid">
        {GALLERY_IMAGES.map((src, i) => (
          <figure className="pp-gallery-item" key={src}>
            <img src={src} alt={`Steel Decor metalwork photograph ${i + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>
    </div></section>

    <section className="pp-band"><div className="pp-inner pp-sectors"><div><Eyebrow>DESIGNED FOR</Eyebrow><h2>Distinguished<br /><em>Spaces.</em></h2><p>SS PVD furniture that adapts seamlessly across premium sectors and unique use-cases, elevating every environment with lasting elegance.</p><Action gold onClick={() => scrollTo('past-projects')}>Explore by Sector</Action></div><div className="pp-sector-grid">{sectors.map(({ icon: Icon, ...sector }) => <article key={sector.name} className="pp-card"><img src={sector.image} alt={sector.name} loading="lazy" /><Button variant="ghost" className="pp-sector-caption" aria-label={`Explore ${sector.name} sector`} onClick={() => scrollTo('past-projects')}><Icon /><h3>{sector.name}</h3><p>{sector.description}</p></Button></article>)}</div></div></section>

    <section className="pp-band"><div className="pp-inner"><Heading eyebrow="TRUSTED BY LEADING BRANDS" description="A trusted partner for architects, designers, and developers worldwide, delivering custom SS PVD furniture for iconic and high-performance spaces.">Proven Expertise<br />Across <em>Global Projects.</em></Heading><div className="pp-trust"><div className="pp-testimonial"><img src={testimonials[testimonialImage]} alt="Refined metalwork in a completed project" loading="lazy" /><div><span className="pp-quote-mark">“</span><blockquote>Steel Decor transformed our office with flawless metalwork—strong, stylish, and exactly on time.</blockquote><span className="pp-short-line" /><cite>Benchmark Plus</cite></div><Button className="pp-testimonial-prev" variant="ghost" size="icon" aria-label="Previous project photo" onClick={() => setTestimonialImage((testimonialImage + 2) % 3)}><ArrowLeft /></Button><Button className="pp-testimonial-next" variant="ghost" size="icon" aria-label="Next project photo" onClick={() => setTestimonialImage((testimonialImage + 1) % 3)}><ArrowRight /></Button><div className="pp-dots">{testimonials.map((_, i) => <Button variant="ghost" key={i} aria-label={`Show project photo ${i + 1}`} aria-pressed={testimonialImage === i} className={testimonialImage === i ? 'is-selected' : ''} onClick={() => setTestimonialImage(i)} />)}</div></div><div className="ad-vars pp-motion-gauges"><Gauge value={projectStatistics.delivered} suffix="+" label="Projects delivered" arc={1} /><Gauge value={projectStatistics.finishes} suffix="" label="Premium PVD finishes" arc={1} /><Gauge value={projectStatistics.sectors} suffix="+" label="Sectors served" arc={1} /></div></div></div></section>

    <section className="pp-band pp-final"><img src={photos.vase} className="pp-final-photo" alt="Gold vase and bespoke marble table" loading="lazy" /><div className="pp-inner"><div className="pp-final-copy"><Eyebrow>LET’S BUILD YOUR NEXT PROJECT</Eyebrow><h2>Start Your<br />Project <em>with Us.</em></h2><p>Whether you’re planning a single bespoke piece or a large-scale project, our team is ready to collaborate and bring your vision to life with SS PVD furniture.</p></div><div className="pp-final-actions"><Action gold onClick={() => setContact('Book a Consultation')}><CalendarDays />Book a Consultation</Action><Action onClick={() => scrollTo('gallery')}><Images />View Gallery</Action><Action onClick={() => setContact('Lets Connect')}><Users />Let’s Connect</Action></div></div></section>

    <Dialog open={contact !== null} onOpenChange={open => { if (!open) setContact(null); }}><DialogContent className="pp-dialog">{contact && <><DialogTitle>{contact}</DialogTitle><DialogDescription>SteelX Décor Project Team</DialogDescription><Button asChild variant="ghost" className="pp-outline pp-action"><a href="tel:+919867447907"><Phone />+91 98765 43210</a></Button><Button asChild variant="ghost" className="pp-outline pp-action"><a href="mailto:contact@steelxdecor.com"><Mail />contact@steelxdecor.com</a></Button><p>Mon–Sat · 10:00 AM–7:00 PM</p></>}</DialogContent></Dialog>
  </main>;
}
