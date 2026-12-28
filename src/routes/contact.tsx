import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, CalendarDays, ChevronDown, Clock, FileText, Layers, Mail, MapPin,
  MessageCircle, MessageSquareText, Pencil, Phone, Send, ShieldCheck, User,
} from "lucide-react";
import heroImg from "@/assets/contact-hero.jpg.asset.json";
import teamImg from "@/assets/contact-team.jpg.asset.json";
import { FaqSection, HowWeWork, ProfessionalSupport, Showroom } from "@/components/contact-sections";
import { FabricationMotionSection, HeroCanvas } from "@/components/animation-demo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — SteelX Décor" },
      { name: "description", content: "Connect with SteelX Décor for bespoke SS PVD furniture consultations, custom designs and quotes." },
      { property: "og:title", content: "Contact Us — SteelX Décor" },
      { property: "og:description", content: "Book a consultation or request a quote for bespoke SS PVD furniture." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const PHONE = "+91 98765 43210";
const EMAIL = "contact@steelxdecor.com";
const NAV = ["Home", "Collections", "Custom & Bespoke", "Projects", "About", "Contact Us"];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-11 w-11 text-gold" aria-hidden>
        <path d="M4 4 L18 20 L4 36 H10 L21 23 L32 36 H38 L24 20 L38 4 H32 L21 17 L10 4 Z" fill="currentColor" />
      </svg>
      <div className="leading-none">
        <div className="font-display text-3xl text-gold-soft">SteelX Décor<sup className="text-xs">®</sup></div>
        <div className="mt-1 text-center font-sans text-[11px] tracking-[0.3em] text-gold-soft/90">SS PVD FURNITURE</div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 border-b border-gold/20 bg-ink/80 backdrop-blur-sm">
      <div className="mx-auto flex h-[92px] max-w-[1600px] items-center justify-between gap-6 px-6 lg:px-14">
        <div className="flex items-center gap-8">
          <Logo />
          <span className="hidden h-10 w-px bg-gold/40 lg:block" />
        </div>
        <nav className="hidden items-center gap-12 font-serif text-lg text-gold-soft/90 lg:flex">
          {NAV.map((n) => (
            <a key={n} href={n === "Contact Us" ? "#top" : "#"} className={`relative flex items-center gap-1 py-2 transition-colors hover:text-gold ${n === "Contact Us" ? "text-gold-soft after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-gold" : ""}`}>
              {n}{n === "Collections" && <ChevronDown className="h-4 w-4" />}
            </a>
          ))}
        </nav>
        <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-sm border border-gold/60 px-6 py-3 font-serif text-lg text-gold-soft transition-colors hover:bg-gold/10">
          <Phone className="h-5 w-5 text-gold" /> <span className="hidden sm:inline">{PHONE}</span>
        </a>
      </div>
    </header>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="animate-rise flex items-center gap-6 font-sans text-sm tracking-[0.3em] text-gold-soft">
      {children}<span className="animate-line h-px w-36 bg-gold/80" />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[900px] overflow-hidden bg-ink">
      <img src={heroImg.url} alt="Gold SS PVD dining table in a luxury interior" className="animate-slow-zoom absolute inset-0 h-full w-full object-cover object-right" />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/70 to-transparent" />
      <div className="ad-vars" style={{ position: "absolute", inset: 0, opacity: 0.35 }} aria-hidden="true"><HeroCanvas /></div>
      <div className="relative z-10 mx-auto max-w-[1600px] px-6 pt-[250px] lg:px-[75px]">
        <Eyebrow>GET IN TOUCH</Eyebrow>
        <h1 className="animate-rise mt-6 font-display text-7xl font-medium text-gold-soft [animation-delay:120ms] md:text-[110px] md:leading-none">Contact Us</h1>
        <p className="animate-rise mt-8 max-w-[580px] font-serif text-xl leading-relaxed text-gold-soft/90 [animation-delay:240ms] md:text-[22px]">
          Connect with SteelX Décor for bespoke SS PVD furniture consultations. Discuss your space, explore custom designs, materials and finishes, and get expert guidance from our team.
        </p>
        <div className="animate-rise mt-12 flex flex-wrap gap-7 [animation-delay:360ms]">
          <a href="#enquiry" className="gold-button group flex items-center gap-4 rounded-sm px-8 py-4 font-serif text-xl font-semibold transition-transform hover:-translate-y-0.5">
            <CalendarDays className="h-5 w-5" /> Book a Consultation <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#enquiry" className="group flex items-center gap-4 rounded-sm border border-gold-soft/70 px-8 py-4 font-serif text-xl font-semibold text-gold-soft transition-colors hover:bg-gold/10">
            <FileText className="h-5 w-5" /> Request a Quote <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

const fieldBase = "w-full rounded-md border border-gold-soft/40 bg-transparent py-3 pl-14 pr-4 font-serif text-lg text-gold-soft placeholder:text-gold-soft/80 outline-hidden transition-colors focus:border-gold focus:bg-gold/5";

function Field({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-5 top-3.5 text-gold">{icon}</span>
      {children}
    </div>
  );
}

function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };
  return (
    <form onSubmit={onSubmit} className="glass-card animate-rise rounded-xl p-8 md:p-10 [animation-delay:200ms]">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 xl:flex-nowrap">
        <MessageSquareText className="h-8 w-8 text-gold" />
        <h3 className="font-display text-3xl text-gold-soft md:text-4xl">Send an Enquiry</h3>
        <span className="hidden h-px w-16 bg-gold/60 md:block" />
        <p className="font-serif text-base italic text-gold-soft/90 xl:whitespace-nowrap">Tell us about your project and requirements.</p>
      </div>
      <div className="mt-9 grid gap-5 md:grid-cols-2">
        <Field icon={<User className="h-5 w-5" />}><input required name="name" aria-label="Full Name" placeholder="Full Name *" className={fieldBase} /></Field>
        <Field icon={<Mail className="h-5 w-5" />}><input required type="email" name="email" aria-label="Email Address" placeholder="Email Address *" className={fieldBase} /></Field>
        <Field icon={<Phone className="h-5 w-5" />}><input required type="tel" name="phone" aria-label="Phone Number" placeholder="Phone Number *" className={fieldBase} /></Field>
        <Field icon={<MapPin className="h-5 w-5" />}><input required name="city" aria-label="City" placeholder="City *" className={fieldBase} /></Field>
        <div className="md:col-span-2">
          <Field icon={<Layers className="h-5 w-5" />}>
            <select required name="projectType" aria-label="Project Type" defaultValue="" className={`${fieldBase} appearance-none [&>option]:bg-ink`}>
              <option value="" disabled>Project Type *</option>
              <option>Residential</option><option>Commercial</option><option>Hospitality</option><option>Custom / Bespoke Piece</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-5 top-4 h-5 w-5 text-gold-soft" />
          </Field>
        </div>
        <div className="md:col-span-2">
          <Field icon={<Pencil className="h-5 w-5" />}>
            <textarea required name="message" aria-label="Your Message / Project Details" rows={4} placeholder="Your Message / Project Details *" className={fieldBase} />
          </Field>
        </div>
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-8">
        <button type="submit" className="gold-button group flex items-center gap-5 rounded-sm px-12 py-4 font-serif text-2xl font-semibold transition-transform hover:-translate-y-0.5">
          <Send className="h-6 w-6" /> Send Enquiry <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </button>
        <span className="hidden h-6 w-px bg-gold-soft/60 sm:block" />
        <p className="flex items-center gap-3 font-serif text-lg italic text-gold-soft/90">
          <ShieldCheck className="h-5 w-5 text-gold" />
          {sent ? "Thank you! Your enquiry has been received." : "We typically respond within 1 business day."}
        </p>
      </div>
    </form>
  );
}

const CARDS = [
  { icon: Phone, title: "Call Us", value: PHONE, text: "Speak directly with our team for quick assistance.", href: `tel:${PHONE.replace(/\s/g, "")}` },
  { icon: Mail, title: "Email Us", value: EMAIL, text: "Share your project details and get a prompt response.", href: `mailto:${EMAIL}` },
  { icon: MessageCircle, title: "WhatsApp", value: PHONE, text: "Chat with us on WhatsApp for quick queries and updates.", href: "https://wa.me/919876543210" },
  { icon: Clock, title: "Business Hours", value: "Mon – Sat, 10:00 AM – 7:00 PM", text: "We're available to assist you during our working hours." },
];

function TalkToTeam() {
  return (
    <section id="enquiry" className="relative overflow-hidden bg-ink py-20">
      <img src={teamImg.url} alt="" className="absolute inset-0 h-full w-full object-cover object-right" loading="lazy" />
      <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/80 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-ink/90 to-transparent" />
      <div className="relative z-10 mx-auto grid max-w-[1600px] gap-10 px-6 lg:grid-cols-[1.05fr_1fr] lg:px-[83px]">
        <div>
          <Eyebrow>TALK TO OUR TEAM</Eyebrow>
          <h2 className="animate-rise mt-5 font-display text-6xl font-medium text-gold-soft md:text-[84px] md:leading-none">Talk to Our Team</h2>
          <p className="animate-rise mt-6 max-w-[620px] font-serif text-xl leading-snug text-gold-soft/90 md:text-[22px]">
            Share your requirements with us. Our design and project team will get in touch with tailored solutions for your SS PVD furniture needs.
          </p>
          <div className="mt-10"><EnquiryForm /></div>
        </div>
        <div className="grid content-end gap-5 sm:grid-cols-2 lg:pt-[420px]">
          {CARDS.map(({ icon: Icon, title, value, text, href }, i) => (
            <div key={title} style={{ animationDelay: `${300 + i * 120}ms` }} className="glass-card animate-rise flex gap-5 rounded-xl p-6 transition-transform hover:-translate-y-1">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-ink/60 text-gold"><Icon className="h-8 w-8" /></span>
              <div className="min-w-0">
                <h4 className="font-serif text-2xl text-gold-soft">{title}</h4>
                {href ? <a href={href} className="mt-1 block break-all font-serif text-lg text-gold-soft hover:text-gold">{value}</a> : <p className="mt-1 font-serif text-lg text-gold-soft">{value}</p>}
                <p className="mt-3 font-serif text-base text-gold-soft/80">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <main className="bg-ink">
      <Header />
      <Hero />
      <TalkToTeam />
      <div className="ad-vars"><FabricationMotionSection /></div>
      <HowWeWork />
      <ProfessionalSupport />
      <FaqSection />
      <Showroom />
    </main>
  );
}
