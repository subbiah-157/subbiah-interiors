import { useRef } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AboutHeroSection } from '@/features/about/sections/AboutHeroSection';
import { DesignPhilosophySection } from '@/features/about/sections/DesignPhilosophySection';
import { OurStorySection } from '@/features/about/sections/OurStorySection';
import { VisionariesSection } from '@/features/about/sections/VisionariesSection';
import { VisionMissionSection } from '@/features/about/sections/VisionMissionSection';
import { WhoWeAreSection } from '@/features/about/sections/WhoWeAreSection';
import { useScrollReveal } from '@/lib/gsap';

export function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollReveal(ref);

  return (
    <PublicLayout>
      <div ref={ref} className="overflow-x-hidden">
        <AboutHeroSection />
        <WhoWeAreSection />
        <OurStorySection />
        <VisionMissionSection />
        <VisionariesSection />
        <DesignPhilosophySection />
      </div>
    </PublicLayout>
  );
}
