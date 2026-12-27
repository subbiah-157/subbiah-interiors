import { apiFetch } from '@/lib/apiClient';
import {
  DEFAULT_FURNITURE_SERVICES,
  DEFAULT_INTERIOR_SERVICES,
  DEFAULT_PROJECTS,
} from '@/lib/defaultCatalog';
import type {
  EnquiryPayload,
  ProjectItem,
  ServiceDivision,
  ServiceItem,
  TestimonialItem,
  WebsiteContentBlock,
} from '@/types/domain';

export async function fetchPublishedServices(division?: ServiceDivision): Promise<ServiceItem[]> {
  try {
    const query = division ? `?division=${division}` : '';
    const data = await apiFetch<ServiceItem[]>(`/public/services${query}`);
    if (data && data.length > 0) return data;
  } catch {
    // Fallback to verified/proposed local catalog when backend is not running
  }
  if (division === 'INTERIOR') return DEFAULT_INTERIOR_SERVICES;
  if (division === 'FURNITURE') return DEFAULT_FURNITURE_SERVICES;
  return [...DEFAULT_INTERIOR_SERVICES, ...DEFAULT_FURNITURE_SERVICES];
}

export async function fetchServiceBySlug(slug: string): Promise<ServiceItem | null> {
  try {
    return await apiFetch<ServiceItem>(`/public/services/${encodeURIComponent(slug)}`);
  } catch {
    const all = [...DEFAULT_INTERIOR_SERVICES, ...DEFAULT_FURNITURE_SERVICES];
    return all.find((s) => s.slug === slug) ?? null;
  }
}

export async function fetchPublishedProjects(category?: string): Promise<ProjectItem[]> {
  try {
    const query = category && category !== 'ALL' ? `?category=${encodeURIComponent(category)}` : '';
    const data = await apiFetch<ProjectItem[]>(`/public/projects${query}`);
    if (data && data.length > 0) return data;
  } catch {
    // Fallback when backend is offline
  }
  if (category && category !== 'ALL') {
    return DEFAULT_PROJECTS.filter((p) => p.category === category);
  }
  return DEFAULT_PROJECTS;
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectItem | null> {
  try {
    return await apiFetch<ProjectItem>(`/public/projects/${encodeURIComponent(slug)}`);
  } catch {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function fetchPublishedTestimonials(): Promise<TestimonialItem[]> {
  try {
    return await apiFetch<TestimonialItem[]>('/public/testimonials');
  } catch {
    // Never invent testimonials if backend is unreachable
    return [];
  }
}

export async function fetchWebsiteContent(): Promise<WebsiteContentBlock[]> {
  try {
    return await apiFetch<WebsiteContentBlock[]>('/public/content');
  } catch {
    return [];
  }
}

export async function submitPublicEnquiry(payload: EnquiryPayload): Promise<{ id: string; message: string }> {
  return apiFetch<{ id: string; message: string }>('/public/enquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
