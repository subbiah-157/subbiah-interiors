export type ServiceDivision = 'INTERIOR' | 'FURNITURE';

export interface ServiceCategory {
  id: string;
  division: ServiceDivision;
  name: string;
  slug: string;
  displayOrder: number;
  published: boolean;
}

export interface ServiceItem {
  id: string;
  categoryId?: string | null;
  categoryName?: string | null;
  division: ServiceDivision;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  heroImageUrl?: string | null;
  featured: boolean;
  published: boolean;
  displayOrder: number;
}

export interface ProjectImage {
  id: string;
  imageUrl: string;
  caption?: string | null;
  displayOrder: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  location?: string | null;
  summary: string;
  description: string;
  coverImageUrl?: string | null;
  beforeImageUrl?: string | null;
  afterImageUrl?: string | null;
  featured: boolean;
  published: boolean;
  images: ProjectImage[];
  createdAt?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  projectType: string;
  quote: string;
  rating: number;
  published: boolean;
}

export interface WebsiteContentBlock {
  id: string;
  contentKey: string;
  section: string;
  title: string;
  body: string;
  mediaUrl?: string | null;
}

export interface WebsiteSetting {
  id: string;
  settingKey: string;
  settingValue: string;
  description?: string | null;
}

export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'IN_PROGRESS' | 'QUOTED' | 'CLOSED';

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  propertyType: string;
  serviceDivision: ServiceDivision;
  serviceRequirement: string;
  location: string;
  budgetRange: string;
  message: string;
}

export interface EnquiryNote {
  id: string;
  note: string;
  createdBy: string;
  createdAt: string;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: string;
  status: EnquiryStatus;
  notes: EnquiryNote[];
  createdAt: string;
}

export interface MediaAsset {
  id: string;
  publicId: string;
  url: string;
  folder: string;
  altText?: string | null;
  resourceType: string;
  createdAt: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
