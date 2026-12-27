import type { ReactNode } from 'react';
import { ConsultationCta } from './ConsultationCta';
import { Footer } from './Footer';
import { MobileTaskbar } from './MobileTaskbar';
import { Navbar } from './Navbar';

interface PublicLayoutProps {
  children: ReactNode;
  transparentNavbarOverHero?: boolean;
  hideCta?: boolean;
}

export function PublicLayout({
  children,
  transparentNavbarOverHero = false,
  hideCta = false,
}: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-navy">
      <Navbar transparentOverHero={transparentNavbarOverHero} />
      <main className={`flex-1 ${transparentNavbarOverHero ? '' : 'pt-20'}`}>
        {children}
      </main>
      {hideCta ? (
        <Footer />
      ) : (
        <div className="relative overflow-hidden rounded-t-[45%_44px] text-ivory sm:rounded-t-[50%_76px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 scale-105 bg-cover bg-center blur-[3px]"
            style={{ backgroundImage: "url('/assets/interiors/wood-grain-bg.jpg')" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-navy-950/45 via-navy-950/40 to-navy-950/60 backdrop-blur-[2px]"
          />
          <div className="relative z-10">
            <ConsultationCta />
            <div className="h-px w-full bg-white/25" />
            <Footer transparentBg />
          </div>
        </div>
      )}
      <MobileTaskbar />
    </div>
  );
}
