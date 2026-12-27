import { motion } from 'motion/react';
import { MessageSquare, Pin } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/gsap';

export function FloatingConnectToy() {
  const reducedMotion = prefersReducedMotion();

  const handleClick = () => {
    const formEl = document.getElementById('contact-enquiry');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Real Push-Pin Anchor */}
      <Pin
        aria-hidden="true"
        className="relative z-20 h-5 w-5 rotate-12 fill-gold text-navy drop-shadow-sm"
        strokeWidth={1.8}
      />

      {/* Hanging Rope + Swaying Taller Toy */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : { rotate: [-2.5, 2.5, -2.5], y: [-3, 3, -3] }
        }
        transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: 'top center' }}
        className="flex flex-col items-center will-change-transform"
      >
        {/* Rope / Cord */}
        <svg
          width="16"
          height="26"
          viewBox="0 0 16 26"
          fill="none"
          aria-hidden="true"
          className="-mt-1.5 text-gold-dark"
        >
          <path
            d="M8 1 C6 9, 10 17, 8 25"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <button
          type="button"
          onClick={handleClick}
          aria-label="Connect With Us — Scroll to Enquiry Form"
          className="group -mt-1 flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {/* Taller Architectural Studio Toy SVG Illustration */}
          <svg
            width="92"
            height="108"
            viewBox="0 0 88 104"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="drop-shadow-[0_12px_20px_rgba(20,33,61,0.3)] transition-transform duration-300 group-hover:scale-105"
          >
            {/* Soft Gold Aura */}
            <circle cx="44" cy="56" r="34" fill="#C6A477" fillOpacity="0.16" />

            {/* Rope Loop Ring at Top of Hat */}
            <circle cx="44" cy="8" r="3.5" stroke="#14213D" strokeWidth="2" fill="#C6A477" />

            {/* Designer Hat / Roof Crown */}
            <path
              d="M24 28C24 17 33 11 44 11C55 11 64 17 64 28H24Z"
              fill="#C6A477"
              stroke="#14213D"
              strokeWidth="2.2"
            />
            <rect x="20" y="26" width="48" height="6.5" rx="3.25" fill="#14213D" />
            <path
              d="M39.5 19.5L44 15.5L48.5 19.5"
              stroke="#14213D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Head */}
            <rect
              x="26"
              y="32"
              width="36"
              height="27"
              rx="13.5"
              fill="#F5F0E8"
              stroke="#14213D"
              strokeWidth="2.2"
            />

            {/* Animated Blinking Eyes */}
            <motion.g
              animate={reducedMotion ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
              style={{ transformOrigin: '44px 44px' }}
            >
              <circle cx="37" cy="44" r="2.6" fill="#14213D" />
              <circle cx="51" cy="44" r="2.6" fill="#14213D" />
            </motion.g>

            {/* Warm Smile */}
            <path
              d="M39 51C41 53.2 47 53.2 49 51"
              stroke="#14213D"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Taller Body Torso */}
            <rect x="30" y="58" width="28" height="25" rx="10" fill="#14213D" />
            <circle cx="44" cy="68" r="2.8" fill="#C6A477" />
            <circle cx="44" cy="76" r="2.2" fill="#C6A477" />

            {/* Legs */}
            <path d="M38 83V94" stroke="#14213D" strokeWidth="4" strokeLinecap="round" />
            <path d="M50 83V94" stroke="#14213D" strokeWidth="4" strokeLinecap="round" />
            <ellipse cx="37" cy="96" rx="4.5" ry="2.5" fill="#C6A477" stroke="#14213D" strokeWidth="1.6" />
            <ellipse cx="51" cy="96" rx="4.5" ry="2.5" fill="#C6A477" stroke="#14213D" strokeWidth="1.6" />

            {/* Waving Hand */}
            <motion.g
              animate={reducedMotion ? undefined : { rotate: [0, 18, -10, 18, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '58px 63px' }}
            >
              <path d="M57 64L68 53" stroke="#14213D" strokeWidth="3.6" strokeLinecap="round" />
              <circle cx="69" cy="52" r="3.8" fill="#C6A477" stroke="#14213D" strokeWidth="1.8" />
            </motion.g>
          </svg>

          {/* Connect With Us Pill Button */}
          <span className="-mt-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-gold/70 bg-navy px-4 py-1.5 text-[11px] font-semibold tracking-wide text-ivory shadow-elevated transition-colors group-hover:bg-gold group-hover:text-navy-950">
            <MessageSquare className="h-3 w-3 text-gold transition-colors group-hover:text-navy-950" />
            <span>Connect With Us</span>
          </span>
        </button>
      </motion.div>
    </div>
  );
}
