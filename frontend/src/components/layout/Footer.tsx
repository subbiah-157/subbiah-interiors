import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/lib/companyInfo';
import { BrandLogo } from './Navbar';

interface FooterProps {
  transparentBg?: boolean;
}

export function Footer({ transparentBg = false }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="relative overflow-hidden text-ivory">
      {transparentBg ? null : (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
            style={{ backgroundImage: "url('/assets/interiors/wood-grain-bg.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-navy-950/50 via-navy-950/35 to-navy-950/55 backdrop-blur-[2px]"
          />
        </>
      )}
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-3">
          <BrandLogo light />
          <p className="mt-4 text-sm leading-relaxed text-ivory/75">
            Thoughtfully designed interiors and handcrafted wooden furniture rooted in over 38 years
            of craftsmanship by {COMPANY_INFO.founderName}.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
            <li><Link to="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link to="/interior-services" className="hover:text-gold">Interior Design Services</Link></li>
            <li><Link to="/furniture-services" className="hover:text-gold">Furniture Services</Link></li>
            <li><Link to="/projects" className="hover:text-gold">Projects &amp; Portfolio</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Consultations</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
            <li><Link to="/contact#contact-enquiry" className="hover:text-gold">Get a Quote</Link></li>
            <li><Link to="/contact#contact-enquiry" className="hover:text-gold">Book Consultation</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact Us</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-gold">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Visit &amp; Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-ivory/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{COMPANY_INFO.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a href={COMPANY_INFO.phoneHref} className="hover:text-gold">{COMPANY_INFO.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold" />
              <a href={COMPANY_INFO.emailHref} className="hover:text-gold">{COMPANY_INFO.email}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-gold" />
              <span>{COMPANY_INFO.hours}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter on the right side of Visit & Contact */}
        <div className="lg:col-span-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Newsletter</h4>
          <p className="mt-4 text-sm leading-relaxed text-ivory/75">
            Receive interior inspiration and studio updates.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2.5">
            <label htmlFor="footer-newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-newsletter-email"
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="Your email address"
              className="w-full rounded-full border border-ivory/25 bg-navy-950/50 px-4 py-2.5 text-xs text-ivory placeholder:text-ivory/50 focus:border-gold focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-gold-light"
            >
              <span>Subscribe</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            {subscribed ? (
              <p className="text-xs text-gold-light">Thank you for subscribing.</p>
            ) : null}
          </form>
        </div>
      </div>

      <div className="relative z-10 mx-[20px] h-px bg-white/25" />
      <div className="relative z-10 px-4 py-5 pb-24 text-center text-xs text-ivory/75 sm:px-6 md:pb-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {COMPANY_INFO.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Subbiah Interiors Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Subbiah Interiors Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Subbiah Interiors LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label="Call Subbiah Interiors"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={COMPANY_INFO.emailHref}
              aria-label="Email Subbiah Interiors"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
