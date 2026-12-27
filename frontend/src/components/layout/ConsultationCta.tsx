import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, Compass, ExternalLink, Star } from 'lucide-react';

const GOOGLE_REVIEW_URL =
  'https://www.google.com/search?hl=en-IN&gl=in&q=FXGW%2BPJ3+Subbiah+Furniture,+Nazareth+Main+Rd,+Megnanapuram,+Semmarikulam,+Tamil+Nadu+628210&ludocid=25669045239700590&lsig=AB86z5UuwOEAJaWqMEquzndeAezP#lrd=0x3b0389002008cb61:0x5b31dc533c5c6e,3';

const CTA_HIGHLIGHTS = [
  'Bespoke Home & Commercial Interiors',
  'Seasoned Teak, Venga Wood & Mica Craft',
  'Consultation, Fabrication & Clean Handover',
] as const;

export function ConsultationCta() {
  useEffect(() => {
    const src = 'https://elfsightcdn.com/platform.js';
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section aria-label="Consultation Call to Action" className="w-full py-14 text-ivory sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Column: Rich Studio CTA Copy, Highlights & Actions */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              <Compass className="h-4 w-4" />
              <span>Begin Your Transformation</span>
            </div>

            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-5xl">
              Ready to Transform Your Space?
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-base">
              Visit our studio in Meignanapuram, Thoothukudi or request a tailored interior design
              and custom wooden furniture consultation with our craftsmanship team.
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {CTA_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-ivory/85 sm:text-sm">
                  <Check className="h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/contact#contact-enquiry"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-light"
              >
                <Check className="h-4 w-4" />
                Book a Consultation
              </Link>
              <Link
                to="/contact#contact-enquiry"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/40 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:border-gold hover:bg-ivory/10"
              >
                Get a Quote
              </Link>
            </div>
          </div>

          {/* Right Side: Google Review Badge + Centered Button Straight Below */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="group relative flex w-full max-w-xs flex-col items-center justify-center gap-3 overflow-hidden rounded-[15px] border border-ivory/20 bg-navy-950/35 px-6 py-6 text-center shadow-[0_16px_40px_-8px_rgba(6,6,57,0.5)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold/50">
              {/* Top & Bottom Center-Outward Hover Lighting Lines */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 shadow-[0_0_14px_rgba(198,164,119,0.85)] transition-all duration-500 ease-out group-hover:scale-x-100 group-hover:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 shadow-[0_0_14px_rgba(198,164,119,0.85)] transition-all duration-500 ease-out group-hover:scale-x-100 group-hover:opacity-100"
              />
              <div
                className="elfsight-app-eb035a4d-c771-41fe-bbe4-f5659b566268 flex justify-center"
                data-elfsight-app-lazy
              />
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/75">
                Trusted Studio Reviews
              </p>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-gold/60 bg-navy-950/55 px-5 py-2.5 text-xs font-semibold tracking-wide text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-navy-950"
              >
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                <span>Add a Review on Google</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
