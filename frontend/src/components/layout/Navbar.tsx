import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  transparentOverHero?: boolean;
}

export function BrandLogo({ light }: { light: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M20 3L35 13.5V34.5C35 35.6 34.1 36.5 33 36.5H7C5.9 36.5 5 35.6 5 34.5V13.5L20 3Z"
          stroke="#C6A477"
          strokeWidth="2"
        />
        <path
          d="M15 24.5C15 22.5 16.8 21.5 20 21.5C23.2 21.5 25 20.5 25 18.5C25 16.5 23 15.5 20 15.5C17 15.5 15.2 16.5 15 18"
          stroke="#C6A477"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M20 13V28"
          stroke="#C6A477"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-none">
        <span
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          className={`block text-[1.4rem] font-bold tracking-[0.16em] ${
            light ? 'text-ivory' : 'text-navy'
          }`}
        >
          SUBBIAH
        </span>
        <span
          className={`mt-1 block text-[9px] font-medium uppercase tracking-[0.34em] ${
            light ? 'text-ivory/80' : 'text-navy/70'
          }`}
        >
          INTERIORS
        </span>
      </div>
    </div>
  );
}

export function Navbar({ transparentOverHero = false }: NavbarProps) {
  const [scrolledPastHero, setScrolledPastHero] = useState(!transparentOverHero);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    if (!transparentOverHero) {
      setScrolledPastHero(true);
      return;
    }

    const handleScroll = () => {
      const heroEl = document.getElementById('home-hero');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setScrolledPastHero(rect.bottom <= 84);
      } else {
        setScrolledPastHero(window.scrollY > 140);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [transparentOverHero]);

  const isTransparent = transparentOverHero && !scrolledPastHero;

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-base font-medium tracking-wide transition-colors ${
      isActive
        ? isTransparent
          ? 'text-ivory after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold'
          : 'text-navy after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gold'
        : isTransparent
          ? 'text-ivory/85 hover:text-gold-light'
          : 'text-navy/80 hover:text-navy'
    }`;

  return (
    <header
      data-testid="desktop-navbar"
      data-state={isTransparent ? 'transparent' : 'solid'}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-navy-950/75 via-navy-950/35 to-transparent text-ivory'
          : 'border-b border-navy/10 bg-white/95 text-navy shadow-[0_6px_24px_-4px_rgba(20,33,61,0.14)] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link to="/" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
          <BrandLogo light={isTransparent} />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary Navigation">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 py-2 text-base font-medium tracking-wide transition-colors ${
                isTransparent ? 'text-ivory/85 hover:text-gold-light' : 'text-navy/80 hover:text-navy'
              }`}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {servicesOpen ? (
              <div className="absolute left-0 top-full pt-2">
                <div className="w-64 rounded-2xl border border-navy/10 bg-ivory-50 p-2 text-navy shadow-elevated">
                  <Link
                    to="/services"
                    onClick={() => setServicesOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-ivory-200"
                  >
                    All Services Overview
                  </Link>
                  <Link
                    to="/interior-services"
                    onClick={() => setServicesOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-ivory-200"
                  >
                    Interior Design Services
                  </Link>
                  <Link
                    to="/furniture-services"
                    onClick={() => setServicesOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-ivory-200"
                  >
                    Furniture Services
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          <NavLink to="/projects" className={linkClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact#contact-enquiry"
            className={`group inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-base font-semibold transition-all duration-200 ${
              isTransparent
                ? 'bg-gold text-navy-950 hover:bg-gold-light shadow-subtle'
                : 'bg-navy text-ivory hover:bg-navy-800 shadow-subtle'
            }`}
          >
            Get a Quote
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/25 lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-navy/10 bg-white px-4 pb-6 pt-4 text-navy shadow-elevated lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile Drawer Navigation">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'Interior Design Services', to: '/interior-services' },
              { label: 'Furniture Services', to: '/furniture-services' },
              { label: 'Projects', to: '/projects' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-base font-medium ${
                    isActive ? 'bg-navy text-ivory' : 'text-navy hover:bg-ivory-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-navy/10 pt-3">
              <Link
                to="/contact#contact-enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full bg-gold px-5 py-3 text-center text-sm font-semibold text-navy-950"
              >
                Get a Quote
              </Link>
              <Link
                to="/contact#contact-enquiry"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full border border-navy/25 px-5 py-3 text-center text-sm font-medium text-navy"
              >
                Book Consultation
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
