import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, Boxes, BookOpen, CalendarDays, Car, CheckSquare, ChevronDown, ClipboardList, Compass, Diamond,
  Gem, Globe, Landmark, LayoutGrid, Layers, MapPin, MessagesSquare, ParkingSquare, PenTool, Plane, Play,
  Settings, ShieldCheck, TrainFront, Truck, Users, X,
} from "lucide-react";
import s1 from "@/assets/contact-s1.jpg.asset.json";
import s2 from "@/assets/contact-s2.jpg.asset.json";
import s3 from "@/assets/contact-s3.jpg.asset.json";
import s4 from "@/assets/contact-s4.jpg.asset.json";
import s5 from "@/assets/contact-s5.jpg.asset.json";
import p1 from "@/assets/contact-p1.jpg.asset.json";
import p2 from "@/assets/contact-p2.jpg.asset.json";
import p3 from "@/assets/contact-p3.jpg.asset.json";
import p4 from "@/assets/contact-p4.jpg.asset.json";
import p5 from "@/assets/contact-p5.jpg.asset.json";
import chair from "@/assets/contact-chair.jpg.asset.json";
import show from "@/assets/contact-showroom.jpg.asset.json";

/** Fades children up when they scroll into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-1000 ease-out ${on ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"} ${className}`}>
      {children}
    </div>
  );
}

function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-6 font-sans text-sm tracking-[0.3em] text-gold-soft ${center ? "justify-center" : ""}`}>
      {center && <span className="h-px w-28 bg-gold/70" />}{children}<span className="h-px w-28 bg-gold/70" />
    </div>
  );
}

const card = "glass-card rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/70";
const btnGold = "gold-button group inline-flex items-center gap-4 rounded-sm px-8 py-4 font-serif text-xl font-semibold transition-transform hover:-translate-y-0.5";
const btnLine = "group inline-flex items-center gap-4 rounded-sm border border-gold-soft/70 px-8 py-4 font-serif text-xl text-gold-soft transition-colors hover:bg-gold/10";
const Arrow = () => <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />;

const STEPS = [
  { img: s1, icon: MessagesSquare, t: "Consultation", d: "Understand your space, needs and vision through a detailed, expert consultation." },
  { img: s2, icon: Layers, t: "Design & Material Selection", d: "Explore bespoke designs, SS PVD finish options and premium material combinations tailored to your space." },
  { img: s3, icon: PenTool, t: "Custom Fabrication", d: "Precision engineering and finishing at our facility, with rigorous quality checks at every stage." },
  { img: s4, icon: CheckSquare, t: "Approval", d: "Review the final design, finishes and project details with realistic visuals (renders or video preview) before production is completed." },
  { img: s5, icon: Truck, t: "Delivery & Installation", d: "Safe delivery and professional on-site installation for a perfect, ready-to-use setup." },
];

export function HowWeWork() {
  return (
    <section className="relative overflow-hidden bg-ink py-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_at_bottom,color-mix(in_oklab,var(--gold)_25%,transparent),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-16">
        <Reveal className="text-center">
          <Eyebrow center>HOW WE WORK</Eyebrow>
          <h2 className="mt-5 font-display text-5xl font-medium text-gold-soft md:text-7xl">From Consultation to Delivery</h2>
          <p className="mx-auto mt-5 max-w-3xl font-sans text-lg leading-relaxed text-gold-soft/85">A seamless, end-to-end journey to bring your bespoke SS PVD furniture to life — with expert guidance, precision craftsmanship, and a flawless on-site experience.</p>
        </Reveal>
        <div className="relative mt-14">
          <div className="absolute left-[10%] right-[10%] top-8 hidden h-px bg-gold/60 lg:block">
            <span className="absolute -top-1 h-2.5 w-2.5 animate-[travel_6s_linear_infinite] rounded-full bg-gold-soft shadow-[0_0_12px_var(--gold)]" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 120} className="flex flex-col items-center">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-ink text-gold-soft shadow-[0_0_20px_-4px_var(--gold)]"><s.icon className="h-7 w-7" /></span>
                <span className="h-5 w-px bg-gold" />
                <div className={`${card} group h-full w-full`}>
                  <div className="relative h-64 overflow-hidden">
                    <img src={s.img.url} alt={s.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent" />
                    {i === 4 && <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-soft/90 text-gold-soft"><Play className="h-5 w-5 fill-current" /></span>}
                  </div>
                  <div className="p-7 pt-3">
                    <div className="font-sans text-lg text-gold">0{i + 1}</div>
                    <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-gold-soft">{s.t}</h3>
                    <p className="mt-4 font-sans text-[15px] leading-relaxed text-gold-soft/85">{s.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-12 text-center">
          <a href="#" className={btnLine}><span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-soft"><Play className="h-3.5 w-3.5 fill-current" /></span> Watch Our Process <Arrow /></a>
        </Reveal>
      </div>
    </section>
  );
}

const SUPPORT = [
  { img: p1, icon: Layers, t: "Specification Support", d: "Product specifications, detailed drawings and integration inputs for your designs." },
  { img: p2, icon: LayoutGrid, t: "Material & Finish Consultation", d: "Expert advice on SS PVD grades, finishes, textures and color options for your space." },
  { img: p3, icon: PenTool, t: "Custom Furniture Guidance", d: "Design development, size modifications and bespoke solutions for unique requirements." },
  { img: p4, icon: Boxes, t: "Bulk Project Coordination", d: "End-to-end support for large and multi-location projects with consistent quality and timelines." },
  { img: p5, icon: Settings, t: "Technical Assistance", d: "Installation inputs, product compatibility and on-site implementation support." },
];

export function ProfessionalSupport() {
  return (
    <section className="relative overflow-hidden bg-ink py-24">
      <div className="relative mx-auto max-w-[1600px] px-6 lg:px-[105px]">
        <Reveal>
          <Eyebrow>PROFESSIONAL SUPPORT</Eyebrow>
          <h2 className="mt-5 max-w-4xl font-display text-5xl font-medium leading-[1.05] text-gold-soft md:text-[64px]">Architects, Interior Designers & Project Consultants</h2>
          <p className="mt-5 max-w-2xl font-sans text-lg leading-relaxed text-gold-soft/85">Dedicated design and project support for professionals. Get expert guidance, technical resources and customization solutions to bring your vision to life with SteelX Décor SS PVD furniture.</p>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SUPPORT.map((s, i) => (
            <Reveal key={s.t} delay={i * 110}>
              <div className={`${card} group h-full text-center`}>
                <div className="h-36 overflow-hidden"><img src={s.img.url} alt={s.t} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="px-5 pb-7 pt-4">
                  <s.icon className="mx-auto h-8 w-8 text-gold" />
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-gold-soft">{s.t}</h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-gold-soft/85">{s.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex flex-wrap justify-center gap-11">
          <a href="#enquiry" className={btnGold}><Compass className="h-5 w-5" /> Request Design Support <Arrow /></a>
          <a href="#" className={btnLine}><BookOpen className="h-5 w-5" /> Download Catalogue <Arrow /></a>
        </Reveal>
      </div>
    </section>
  );
}

const FAQS = [
  { icon: X, q: "Can I customize furniture to my space and requirements?", a: "Yes. We specialize in fully custom, made-to-order SS PVD furniture. You can personalize dimensions, design, PVD finish (e.g., Gold, Rose Gold, Champagne, Black), materials, and other details to perfectly suit your space and style." },
  { icon: Layers, q: "What PVD finishes are available?", a: "We offer Gold, Rose Gold, Champagne, Black, Bronze and more, in mirror, brushed and textured variations." },
  { icon: Truck, q: "Do you offer delivery and installation?", a: "Yes. Our team handles safe delivery and professional on-site installation." },
  { icon: CalendarDays, q: "What is the typical lead time for a custom order?", a: "Lead time depends on design and quantity; our team confirms an exact timeline with your quote." },
  { icon: Users, q: "How can I book a consultation or showroom appointment?", a: "Call or WhatsApp us, or send an enquiry using the form above, and we'll schedule a time that suits you." },
];

const PILLARS = [
  { icon: Gem, t: "Bespoke Design", d: "Tailored to Your Space" },
  { icon: Layers, t: "Premium PVD Finishes", d: "Timeless & Durable" },
  { icon: ShieldCheck, t: "End-to-End Support", d: "From Design to Installation" },
  { icon: Globe, t: "Global-Standard Quality", d: "Crafted for Lasting Impact" },
];

export function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="relative overflow-hidden bg-ink py-20">
      <div className="mx-auto grid max-w-[1600px] gap-8 px-6 lg:grid-cols-[1fr_1.4fr] lg:px-[62px]">
        <Reveal>
          <Eyebrow>FAQS</Eyebrow>
          <h2 className="mt-4 font-display text-5xl font-medium text-gold-soft md:text-[52px]">Frequently Asked Questions</h2>
          <p className="mt-4 font-serif text-lg text-gold-soft/85">Find quick answers to common queries about our custom furniture, finishes, orders, delivery, lead time, and consultations.</p>
          <div className="mt-7 space-y-3.5">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className={`rounded-md border transition-all duration-500 ${isOpen ? "glass-card border-gold/70 shadow-[0_0_24px_-8px_var(--gold)]" : "border-gold-soft/30 hover:border-gold/60"}`}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="flex w-full items-center gap-4 px-6 py-3.5 text-left font-serif text-lg text-gold-soft">
                    <f.icon className="h-6 w-6 shrink-0 text-gold" /><span className="flex-1">{f.q}</span>
                    <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <p className="overflow-hidden pl-16 pr-6 font-serif text-[15px] leading-relaxed text-gold-soft/85"><span className="block pb-5">{f.a}</span></p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
        <Reveal delay={150} className="lg:pt-6">
          <div className="relative h-full min-h-[560px] overflow-hidden rounded-2xl border border-gold/40">
            <img src={chair.url} alt="Beige armchair with gold SS PVD frame" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-right" />
            <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-transparent" />
            <div className="relative p-10 pt-20 md:p-14 md:pt-20">
              <Eyebrow>LET’S BUILD TOGETHER</Eyebrow>
              <h2 className="mt-8 font-display text-6xl font-medium leading-[0.95] text-gold-soft md:text-[84px]">Let’s Create<br />Your Space</h2>
              <p className="mt-8 max-w-md font-serif text-lg leading-relaxed text-gold-soft/90">Bring your vision to life with bespoke SS PVD furniture crafted for your space, style, and purpose. Connect with our design experts for a personalized quote or a one-on-one consultation.</p>
              <div className="mt-10 flex flex-wrap gap-6">
                <a href="#enquiry" className={btnGold}><ClipboardList className="h-5 w-5" /> Request a Quote <Arrow /></a>
                <a href="#enquiry" className={btnLine}><CalendarDays className="h-5 w-5" /> Schedule a Consultation <Arrow /></a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <div className="mx-auto mt-16 max-w-[1600px] px-6 lg:px-[62px]">
        <div className="flex items-center gap-6"><span className="h-px flex-1 bg-gold/40" /><span className="font-sans text-sm tracking-[0.35em] text-gold">STEELX DÉCOR EXPERIENCE</span><span className="h-px flex-1 bg-gold/40" /></div>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-gold-soft/40">
          {PILLARS.map((p, i) => (
            <Reveal key={p.t} delay={i * 100} className="flex items-center justify-center gap-5">
              <p.icon className="h-11 w-11 text-gold" />
              <div><div className="font-serif text-xl text-gold-soft">{p.t}</div><div className="font-serif text-gold-soft/80">{p.d}</div></div>
            </Reveal>
          ))}
        </div>
        <div className="mt-14 h-px bg-linear-to-r from-transparent via-gold to-transparent shadow-[0_0_20px_var(--gold)]" />
      </div>
    </section>
  );
}

export function Showroom() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="grid lg:grid-cols-[1fr_1fr]">
        <div className="relative min-h-[520px]">
          <img src={show.url} alt="SteelX Décor studio showroom" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-ink" />
        </div>
        <Reveal className="px-6 py-14 lg:-ml-8 lg:pr-12">
          <Eyebrow>VISIT OUR</Eyebrow>
          <h2 className="mt-2 font-display text-6xl font-medium text-gold-soft md:text-[72px]">Studio / Showroom</h2>
          <p className="mt-4 max-w-2xl font-serif text-xl leading-snug text-gold-soft/90">Experience the craftsmanship, finishes, and material excellence of SteelX Décor SS PVD furniture in person. Explore our curated displays, discuss custom requirements, and get expert guidance from our design team.</p>
          <div className="mt-9 grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
              <div>
                <div className="font-sans text-xs tracking-[0.3em] text-gold-soft">OUR STUDIO ADDRESS</div>
                <div className="mt-4 font-serif text-3xl text-gold-soft">SteelX Décor Studio</div>
                <p className="mt-2 font-serif text-lg leading-snug text-gold-soft/90">Plot No. 27, Sector 63, Noida,<br />Gautam Buddh Nagar – 201301,<br />Uttar Pradesh, India</p>
              </div>
            </div>
            <span className="hidden h-36 w-px bg-gold/40 md:block" />
            <a href="https://maps.google.com/?q=Sector+63+Noida" target="_blank" rel="noreferrer" className="relative block h-44 overflow-hidden rounded-xl border border-gold/60 bg-[oklch(0.17_0.01_60)]">
              <svg viewBox="0 0 300 170" className="absolute inset-0 h-full w-full text-gold/70" fill="none" stroke="currentColor">
                <path d="M0 120 L300 70 M60 0 L130 170 M170 0 L250 170 M0 40 L300 150" strokeWidth="2.5" />
                <path d="M0 80 L300 20 M100 0 L60 170 M220 0 L290 170 M0 160 L300 110" strokeWidth="1" opacity=".4" />
              </svg>
              <span className="absolute right-6 top-6 font-sans text-sm text-gold-soft">Sector 63</span>
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"><span className="absolute left-1/2 top-full h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-gold/40" /><MapPin className="relative h-10 w-10 fill-gold-soft text-ink" /></span>
            </a>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto_1.1fr]">
            <div>
              <div className="flex items-center gap-4 font-sans text-xs tracking-[0.3em] text-gold-soft"><Landmark className="h-6 w-6 text-gold" /> NEARBY LANDMARKS</div>
              <ul className="mt-4 list-disc space-y-1 pl-12 font-sans text-[15px] text-gold-soft/90 marker:text-gold">
                <li>Noida Electronic City Metro Station – 2.5 km</li><li>Sector 62 IT Hub – 1.8 km</li><li>Fortis Hospital, Noida – 4.2 km</li>
              </ul>
            </div>
            <span className="hidden w-px bg-gold/40 md:block" />
            <div>
              <div className="flex items-center gap-4 font-sans text-xs tracking-[0.3em] text-gold-soft"><Car className="h-6 w-6 text-gold" /> TRAVEL DETAILS</div>
              <p className="mt-4 flex items-center gap-3 font-sans text-[15px] text-gold-soft/90"><Plane className="h-5 w-5 text-gold" /> Indira Gandhi (IGI) Airport – ~36 km (≈ 60 min)</p>
              <p className="mt-3 flex items-center gap-3 font-sans text-[15px] text-gold-soft/90"><TrainFront className="h-5 w-5 text-gold" /> New Delhi Railway Station – ~20 km (≈ 40 min)</p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 border-t border-gold/40 pt-8 md:grid-cols-[1fr_auto_1fr]">
            <div className="flex gap-5"><ParkingSquare className="h-12 w-12 shrink-0 text-gold" /><div><div className="font-serif text-xl text-gold-soft">Parking Available</div><p className="font-serif text-gold-soft/85">Dedicated and convenient parking at the studio.</p></div></div>
            <span className="hidden w-px bg-gold/40 md:block" />
            <div className="flex gap-5"><CalendarDays className="h-12 w-12 shrink-0 text-gold" /><div><div className="font-serif text-xl text-gold-soft">Visit by Appointment</div><p className="font-serif text-gold-soft/85">Book a preferred time for a personalized experience.</p></div></div>
          </div>
          <div className="mt-10 text-center">
            <a href="https://maps.google.com/?q=Plot+27+Sector+63+Noida" target="_blank" rel="noreferrer" className={`${btnGold} px-24 text-2xl`}><MapPin className="h-6 w-6 fill-current" /> Get Directions <Arrow /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
