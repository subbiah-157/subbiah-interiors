import { useEffect, useRef } from 'react';
import {
  Armchair,
  ArrowRight,
  Clock,
  Compass,
  ExternalLink,
  Facebook,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  PenTool,
  Phone,
  Ruler,
  Sofa,
  Sparkles,
} from 'lucide-react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { FloatingConnectToy } from '@/components/layout/FloatingConnectToy';
import { FaqSection } from '@/components/ui/FaqSection';
import { EnquiryForm } from '@/features/enquiries/EnquiryForm';
import { COMPANY_INFO } from '@/lib/companyInfo';
import { gsap, prefersReducedMotion, useScrollReveal } from '@/lib/gsap';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3812.635983722131!2d77.99397147485186!3d8.476769491564092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0389002008cb61%3A0x5b31dc533c5c6e!2sSubbiah%20Furniture!5e1!3m2!1sen!2sin!4v1798290496244!5m2!1sen!2sin';

const WHATSAPP_URL =
  'https://wa.me/919442323108?text=Hello%20Subbiah%20Interiors%2C%20I%20would%20like%20to%20discuss%20an%20interior%20or%20custom%20furniture%20project.';

const CONTACT_HERO_ICONS = [
  { Icon: Phone, className: 'left-[3%] top-[14%] h-8 w-8 text-gold/30', floatY: -10, duration: 6.4, spin: 360 },
  { Icon: Mail, className: 'left-[34%] top-[6%] h-7 w-7 text-navy/12', floatY: 9, duration: 7.2, spin: -360 },
  { Icon: Compass, className: 'left-[48%] top-[12%] h-8 w-8 text-gold/25', floatY: -10, duration: 7.6, spin: 360 },
  { Icon: MessageCircle, className: 'right-[44%] top-[6%] h-7 w-7 text-navy/12', floatY: 9, duration: 6.8, spin: -360 },
  { Icon: MapPin, className: 'right-[4%] top-[10%] h-8 w-8 text-gold/30', floatY: -11, duration: 7.0, spin: 360 },
  { Icon: Armchair, className: 'left-[4%] bottom-[10%] h-9 w-9 text-gold/25', floatY: 10, duration: 7.8, spin: -360 },
  { Icon: Ruler, className: 'left-[28%] bottom-[4%] h-7 w-7 text-navy/12', floatY: -9, duration: 6.5, spin: 360 },
  { Icon: PenTool, className: 'left-[48%] bottom-[16%] h-7 w-7 text-gold/30', floatY: 10, duration: 6.2, spin: -360 },
  { Icon: Sofa, className: 'right-[22%] bottom-[4%] h-9 w-9 text-gold/25', floatY: -10, duration: 8.0, spin: 360 },
  { Icon: Layers, className: 'right-[3%] bottom-[14%] h-8 w-8 text-navy/12', floatY: 9, duration: 7.1, spin: -360 },
  { Icon: Sparkles, className: 'right-[49%] top-[46%] h-6 w-6 text-gold/35', floatY: -8, duration: 5.6, spin: 360 },
] as const;

export function ContactPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroFrameRef = useRef<HTMLDivElement>(null);

  useScrollReveal(pageRef);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '[data-contact-eyebrow-line]',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, transformOrigin: 'left center' },
        0.05
      )
        .fromTo(
          '[data-contact-eyebrow]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.1
        )
        .fromTo(
          '[data-contact-title-line]',
          { clipPath: 'inset(0 0 100% 0)', y: 26, opacity: 0 },
          { clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, duration: 0.85, stagger: 0.14 },
          0.18
        )
        .fromTo(
          '[data-contact-desc]',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75 },
          0.4
        )
        .fromTo(
          '[data-contact-cta]',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 },
          0.52
        )
        .fromTo(
          '[data-contact-meta]',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.62
        )
        .fromTo(
          heroFrameRef.current,
          { clipPath: 'inset(100% 0 0 0)', opacity: 0.4 },
          { clipPath: 'inset(0% 0 0 0)', opacity: 1, duration: 1.05, ease: 'power3.inOut' },
          0.22
        )
        .fromTo(
          '[data-contact-hero-img]',
          { scale: 1.12 },
          { scale: 1, duration: 1.25, ease: 'power2.out' },
          0.22
        );

      gsap.to('[data-contact-curve]', {
        strokeDashoffset: -120,
        duration: 18,
        repeat: -1,
        ease: 'none',
      });

      const iconEls = gsap.utils.toArray<HTMLElement>('[data-contact-float-icon]', hero);
      iconEls.forEach((el, idx) => {
        const cfg = CONTACT_HERO_ICONS[idx];
        if (!cfg) return;
        gsap.to(el, {
          y: cfg.floatY,
          duration: cfg.duration,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(el, {
          rotation: cfg.spin,
          duration: 22 + idx * 2,
          repeat: -1,
          ease: 'none',
        });
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <PublicLayout>
      <div ref={pageRef} className="overflow-x-hidden bg-white">
        {/* 1. Editorial Contact Hero (About-Inspired with Distinct Layered Studio Frame) */}
        <section
          ref={heroRef}
          className="relative overflow-hidden border-b border-navy/10 bg-white pb-20 pt-14 sm:pb-40 lg:pb-40 lg:pt-20"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute -left-24 -top-20 h-[400px] w-[400px] rounded-full opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(198,164,119,0.22) 0%, rgba(255,255,255,0) 70%)',
              }}
            />
            <svg
              viewBox="0 0 1440 620"
              fill="none"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                data-contact-curve
                d="M-60,440 C260,340 480,520 820,340 C1080,200 1280,260 1500,140"
                stroke="#C6A477"
                strokeOpacity="0.24"
                strokeWidth="1.25"
                strokeDasharray="10 8"
              />
            </svg>
            {CONTACT_HERO_ICONS.map(({ Icon, className }, idx) => (
              <div
                key={idx}
                data-contact-float-icon
                className={`absolute will-change-transform ${className}`}
              >
                <Icon className="h-full w-full" strokeWidth={1.4} />
              </div>
            ))}
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left Copy */}
              <div className="space-y-6 lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span
                    data-contact-eyebrow-line
                    className="hidden h-px w-10 bg-gold sm:inline-block"
                  />
                  <p
                    data-contact-eyebrow
                    className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-dark"
                  >
                    CONTACT SUBBIAH INTERIORS
                  </p>
                </div>

                <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]">
                  <span data-contact-title-line className="block">
                    Let&apos;s Design Something
                  </span>
                  <span data-contact-title-line className="block">
                    Extraordinary <span className="italic text-gold-dark">Together.</span>
                  </span>
                </h1>

                <p
                  data-contact-desc
                  className="max-w-xl text-base leading-relaxed text-navy/80 sm:text-lg"
                >
                  Reach out by phone, WhatsApp, email, or visit our showroom and workshop in
                  Meignanapuram, Thoothukudi to plan your interior or custom furniture project.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    data-contact-cta
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-navy-800"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" />
                    <span>Chat on WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    data-contact-cta
                    href="#contact-enquiry"
                    className="group inline-flex items-center gap-2 rounded-full border border-navy/25 bg-white/90 px-7 py-3.5 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold-dark"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>

                <div data-contact-meta className="pt-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-navy/85 lg:flex-nowrap lg:whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                      <strong className="font-semibold text-navy">Mon – Sat:</strong> 09:00 AM – 10:00 PM
                    </span>
                    <span aria-hidden="true" className="text-navy/25">|</span>
                    <span>
                      <strong className="font-semibold text-navy">{COMPANY_INFO.phone}</strong>
                    </span>
                    <span aria-hidden="true" className="text-navy/25">|</span>
                    <span>Meignanapuram, Thoothukudi</span>
                  </div>
                  <div className="my-3 h-px w-full bg-navy/15" />
                  <p className="text-[10px] tracking-[0.08em] text-navy/65 sm:text-[11px] lg:whitespace-nowrap">
                    <span className="mr-1.5 font-medium text-navy/55">Visit Us:</span>
                    <span className="font-semibold uppercase text-navy/80">
                      NAZARETH ROAD &bull; JAY MAHAL OPPOSITE &bull; MEIGNANAPURAM
                    </span>
                  </p>
                </div>
              </div>

              {/* Right: Layered Architectural Studio Frame */}
              <div className="lg:col-span-6">
                <div className="group relative mx-auto max-w-lg p-3">
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-24 w-24 rounded-[5px] bg-gold transition-transform duration-500 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 right-0 h-[82%] w-[86%] rounded-[5px] bg-navy transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
                  />
                  <div
                    ref={heroFrameRef}
                    className="relative overflow-hidden rounded-[5px] border border-gold/75 bg-white p-2.5 shadow-elevated transition-all duration-500 ease-out group-hover:-translate-y-1"
                  >
                    <div className="overflow-hidden rounded-[3px] border border-gold/50">
                      <img
                        data-contact-hero-img
                        src="/assets/interiors/tv-unit-lounge.jpg"
                        alt="Subbiah Interiors showroom and bespoke lounge craftsmanship"
                        className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Pin & Rope Hanging Toy Anchored at Hero Image Bottom-Left Corner */}
                  <div className="mt-6 flex justify-center sm:mt-0 sm:block sm:absolute sm:left-2 sm:top-[calc(100%-32px)] sm:z-20">
                    <FloatingConnectToy />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Direct Contact & White Enquiry Form */}
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Left Column: Wood-Grain Editorial Contact Panel */}
            <div data-reveal-left className="flex flex-col lg:col-span-5">
              <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[5px] p-8 text-ivory shadow-elevated sm:p-10">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
                  style={{ backgroundImage: "url('/assets/interiors/wood-grain-bg.jpg')" }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-navy-950/55 via-navy-950/45 to-navy-950/70 backdrop-blur-[2px]"
                />

                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Studio &amp; Workshop
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory">
                    Direct Contact
                  </h2>

                  <ul className="mt-8 divide-y divide-ivory/15 border-y border-ivory/15 text-sm text-ivory/90">
                    <li className="flex items-start gap-3.5 py-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                      <span>{COMPANY_INFO.address}</span>
                    </li>
                    <li className="flex items-center gap-3.5 py-4">
                      <Phone className="h-5 w-5 shrink-0 text-gold" />
                      <a href={COMPANY_INFO.phoneHref} className="transition-colors hover:text-gold-light">
                        {COMPANY_INFO.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3.5 py-4">
                      <Mail className="h-5 w-5 shrink-0 text-gold" />
                      <a href={COMPANY_INFO.emailHref} className="transition-colors hover:text-gold-light">
                        {COMPANY_INFO.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-3.5 py-4">
                      <Clock className="h-5 w-5 shrink-0 text-gold" />
                      <span>{COMPANY_INFO.hours}</span>
                    </li>
                  </ul>

                  {/* WhatsApp Quick Shortcut */}
                  <div className="mt-7">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-elevated transition-colors hover:bg-gold-light"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>

                {/* Social Media Icons */}
                <div className="relative z-10 mt-8 border-t border-ivory/15 pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Connect With Us
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Subbiah Interiors WhatsApp"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <a
                      href={COMPANY_INFO.instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Subbiah Interiors Instagram"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                    <a
                      href="https://www.facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Subbiah Interiors Facebook"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                    <a
                      href="https://www.linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Subbiah Interiors LinkedIn"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      aria-label="Call Subbiah Interiors"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <a
                      href={COMPANY_INFO.emailHref}
                      aria-label="Email Subbiah Interiors"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Pure White Enquiry Form */}
            <div
              id="contact-enquiry"
              data-reveal-right
              className="scroll-mt-24 rounded-[5px] border border-navy/10 border-t-2 border-t-gold bg-white p-6 shadow-subtle sm:p-10 lg:col-span-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Project Enquiry
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-navy">
                Send an Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-navy/70">
                Share your requirements and our design team will respond promptly.
              </p>
              <div className="mt-7">
                <EnquiryForm submitLabel="Send Message" />
              </div>
            </div>
          </div>

          {/* 3. Google Maps Studio Location */}
          <div data-reveal className="mt-16">
            <div className="mb-6 flex flex-col justify-between gap-3 border-b border-navy/15 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Location Map
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Visit Our Showroom &amp; Workshop
                </h2>
              </div>
              <p className="text-sm text-navy/70">{COMPANY_INFO.address}</p>
            </div>
            <div className="overflow-hidden rounded-[5px] border border-navy/15 bg-white shadow-subtle transition-shadow duration-500 hover:shadow-elevated">
              <iframe
                src={MAP_EMBED_URL}
                title="Subbiah Furniture & Interiors Location Map"
                className="block h-[360px] w-full border-0 sm:h-[450px]"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>

        {/* 4. Frequently Asked Questions */}
        <div className="border-t border-navy/10">
          <FaqSection />
        </div>
      </div>
    </PublicLayout>
  );
}
