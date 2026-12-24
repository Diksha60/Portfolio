export type ImageAsset = { url: string; alt: string };
export type GalleryImage = ImageAsset & { caption?: string };
export type SeoFields = { title?: string; description?: string; ogImage?: string };

export type Availability = "available" | "limited" | "unavailable";

export type SocialLink = { label: string; url: string };

export type ProfileDTO = {
  id: string;
  name: string;
  designation: string;
  headline: string;
  intro: string;
  availability: Availability;
  availabilityNote: string;
  location: string;
  timezone: string;
  email: string;
  currentFocus: string;
  avatar: ImageAsset | null;
  aboutPreview: string;
  about: {
    introduction: string;
    background: string;
    philosophy: string;
    journey: string;
    interests: string;
    personal: string;
  };
  principles: { title: string; body: string }[];
  socials: SocialLink[];
  resumeUrl: string;
  seo: SeoFields & { keywords: string[] };
  updatedAt: string;
};

export type ProjectKind = "website" | "application" | "library" | "other";

export type ProjectDTO = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  category: string;
  kind: ProjectKind;
  technologies: string[];
  year: number | null;
  thumbnail: ImageAsset | null;
  heroImage: ImageAsset | null;
  gallery: GalleryImage[];
  role: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string;
  results: string;
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  seo: SeoFields;
  createdAt: string;
  updatedAt: string;
};

export type ProjectCard = Pick<
  ProjectDTO,
  | "id"
  | "title"
  | "slug"
  | "summary"
  | "category"
  | "technologies"
  | "year"
  | "thumbnail"
  | "liveUrl"
  | "repoUrl"
  | "featured"
>;

export type ExperienceDTO = {
  id: string;
  company: string;
  companyUrl: string;
  role: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  order: number;
};

export type CategoryDTO = { id: string; name: string; slug: string; description: string };

export type PostStatus = "draft" | "published";

export type PostDTO = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover: ImageAsset | null;
  category: CategoryDTO | null;
  tags: string[];
  status: PostStatus;
  featured: boolean;
  publishedAt: string | null;
  readingTime: number;
  seo: SeoFields;
  createdAt: string;
  updatedAt: string;
};

export type PostCard = Omit<PostDTO, "content" | "seo">;

export type SkillGroup = "frontend" | "backend" | "database" | "tools" | "other";

export type SkillDTO = { id: string; name: string; group: SkillGroup; note: string; order: number };

export type EducationDTO = {
  id: string;
  institution: string;
  qualification: string;
  field: string;
  startYear: number | null;
  endYear: number | null;
  description: string;
  order: number;
};

export type CertificationKind = "certification" | "achievement";

export type CertificationDTO = {
  id: string;
  name: string;
  issuer: string;
  kind: CertificationKind;
  date: string | null;
  credentialUrl: string;
  description: string;
};

export type ContactMessageDTO = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type TocItem = { id: string; text: string; depth: 2 | 3 };
