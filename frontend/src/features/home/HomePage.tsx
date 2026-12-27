import { useEffect, useRef, useState } from 'react';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { HeroSection } from '@/features/home/HeroSection';
import { CustomFurnitureSection } from '@/features/home/sections/CustomFurnitureSection';
import { CustomerReviewsSection } from '@/features/home/sections/CustomerReviewsSection';
import { FeaturedProjectsSection } from '@/features/home/sections/FeaturedProjectsSection';
import { InteriorDesignSection } from '@/features/home/sections/InteriorDesignSection';
import { MetricsBannerSection } from '@/features/home/sections/MetricsBannerSection';
import { StudioPillarsSection } from '@/features/home/sections/StudioPillarsSection';
import { WhyChooseAndProcessSection } from '@/features/home/sections/WhyChooseAndProcessSection';
import { useScrollReveal } from '@/lib/gsap';
import {
  fetchPublishedProjects,
  fetchPublishedServices,
  fetchPublishedTestimonials,
} from '@/services/publicApi';
import type { ProjectItem, ServiceItem, TestimonialItem } from '@/types/domain';

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [interiorServices, setInteriorServices] = useState<ServiceItem[]>([]);
  const [furnitureServices, setFurnitureServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  useEffect(() => {
    void fetchPublishedServices('INTERIOR').then((items) => setInteriorServices(items.slice(0, 6)));
    void fetchPublishedServices('FURNITURE').then((items) => setFurnitureServices(items.slice(0, 6)));
    void fetchPublishedProjects().then((items) => setProjects(items.slice(0, 4)));
    void fetchPublishedTestimonials().then(setTestimonials);
  }, []);

  useScrollReveal(pageRef, [interiorServices.length, furnitureServices.length, projects.length]);

  return (
    <PublicLayout transparentNavbarOverHero>
      <div ref={pageRef} className="overflow-x-hidden">
        <HeroSection />
        <StudioPillarsSection />
        <MetricsBannerSection />
        <InteriorDesignSection services={interiorServices} />
        <CustomFurnitureSection services={furnitureServices} />
        <FeaturedProjectsSection projects={projects} />
        <WhyChooseAndProcessSection />
        <CustomerReviewsSection testimonials={testimonials} />
      </div>
    </PublicLayout>
  );
}
