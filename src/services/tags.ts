/** Cache tags shared by cached readers and the admin mutations that invalidate them. */
export const TAGS = {
  profile: "profile",
  projects: "projects",
  project: (slug: string) => `project:${slug}`,
  experience: "experience",
  posts: "posts",
  post: (slug: string) => `post:${slug}`,
  categories: "categories",
  skills: "skills",
  education: "education",
  certifications: "certifications",
} as const;
