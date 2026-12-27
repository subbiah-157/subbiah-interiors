import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { prefersReducedMotion } from '@/lib/gsap';

export const STUDIO_FAQS = [
  {
    q: 'Do you handle both complete interiors and individual custom furniture?',
    a: 'Yes. We operate dedicated Interior Design and Furniture divisions—from turnkey home interiors and modular kitchens to bespoke Venga wood beds, teak doors, and cupboards.',
  },
  {
    q: 'Where is your workshop and showroom located?',
    a: 'We are located at Nazareth Road, Jay Mahal Opposite, Meignanapuram, Thoothukudi - 628210.',
  },
  {
    q: 'What woods and materials do you work with?',
    a: 'We work with seasoned teak wood, Venga wood, moisture-resistant plywood, and high-grade mica laminates tailored to each project.',
  },
  {
    q: 'Can furniture and cabinetry be customized to exact room dimensions?',
    a: 'Yes. Every wardrobe, modular kitchen, bed, dining table, and TV unit is crafted to fit your room measurements, storage needs, and finish preferences.',
  },
  {
    q: 'Do you undertake commercial and office interior projects?',
    a: 'Yes. Alongside residential homes, we design and build commercial interiors, office workspaces, reception units, and custom office furniture.',
  },
  {
    q: 'What does your project process look like from start to finish?',
    a: 'We begin with a consultation and site visit, curate layouts and timber/mica materials, fabricate with precision in our workshop, and complete clean on-site installation.',
  },
  {
    q: 'How can I request a quote or schedule a consultation?',
    a: 'Use our Send an Enquiry form on this page, message us directly on WhatsApp, or call +91 9442323108 to discuss your scope and budget.',
  },
  {
    q: 'What are your showroom and workshop hours?',
    a: 'We are open Monday through Saturday from 09:00 AM to 10:00 PM. Sunday or holiday visits can be confirmed in advance by phone.',
  },
] as const;

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reducedMotion = prefersReducedMotion();

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div data-reveal-left className="space-y-5 lg:col-span-5">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Quick answers about our interior design process, timber materials, and studio consultations."
          />
          <div className="pt-2">
            <a
              href="#contact-enquiry"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold-dark"
            >
              <span>Still have a question? Send an Enquiry</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
          <div className="pt-1">
            <Link
              to="/services"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark underline decoration-gold/50 underline-offset-4 hover:text-navy"
            >
              Explore Our Services
            </Link>
          </div>
        </div>

        <div
          data-reveal-right
          className="divide-y divide-navy/15 border-y border-navy/15 lg:col-span-7"
        >
          {STUDIO_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <h3 className="font-serif text-xl font-semibold text-navy transition-colors hover:text-gold-dark">
                    {item.q}
                  </h3>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy transition-all duration-300 ${
                      isOpen ? 'rotate-180 border-gold bg-gold/15 text-gold-dark' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 text-sm leading-relaxed text-navy/75">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
