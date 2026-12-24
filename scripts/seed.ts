/**
 * Seeds the database.
 *
 *   npm run seed                 → creates/updates the admin from ADMIN_USERNAME / ADMIN_PASSWORD,
 *                                  and adds placeholder content ONLY if the database has no profile yet.
 *   npm run seed -- --admin-only → only creates/updates the admin account.
 *
 * Every piece of placeholder content is wrapped in [brackets] so it is obvious
 * what still needs replacing. Nothing here describes real people, employers or results.
 */
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { Admin } from "../src/models/Admin";
import { Profile } from "../src/models/Profile";
import { Project } from "../src/models/Project";
import { Experience } from "../src/models/Experience";
import { Blog } from "../src/models/Blog";
import { Category } from "../src/models/Category";
import { Skill } from "../src/models/Skill";
import { Education } from "../src/models/Education";
import { Certification } from "../src/models/Certification";
import { readingTime } from "../src/lib/utils";

const adminOnly = process.argv.includes("--admin-only");

async function seedAdmin() {
  const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!username || password.length < 12) {
    throw new Error("Set ADMIN_USERNAME and an ADMIN_PASSWORD of at least 12 characters before seeding.");
  }
  const passwordHash = await bcrypt.hash(password, 12);
  // A single existing admin is updated in place, so changing the username never leaves the old login working.
  const existing = await Admin.find().select("_id").limit(2).lean();
  const filter = existing.length === 1 ? { _id: existing[0]._id } : { username };
  await Admin.findOneAndUpdate(filter, { username, passwordHash }, { upsert: true });
  console.log(`✓ Admin account ready: ${username}`);
}

const P = (s: string) => `[${s}]`;

async function seedContent() {
  if (await Profile.exists({ key: "main" })) {
    console.log("• Profile already exists — skipping placeholder content.");
    return;
  }

  await Profile.create({
    key: "main",
    name: "Your Name",
    designation: "Full-stack Engineer",
    headline: P("I build web products end-to-end — from the database schema to the last pixel — for teams that need them to hold up in production."),
    intro: P("Two or three sentences: what you work on, the kind of teams you work with, and what they can expect from you. Edit in Admin → Profile."),
    availability: "available",
    availabilityNote: P("from Jan 2027"),
    location: "Kathmandu, Nepal",
    timezone: "Asia/Kathmandu",
    email: "hello@yourname.com.np",
    currentFocus: P("What you're working on or learning right now"),
    avatar: null,
    aboutPreview: [
      P("Your opening line about how you approach software. Make it specific: a habit, a standard you hold, a trade-off you care about."),
      P("A second paragraph with supporting detail — the kinds of problems you like, the kind of codebase you leave behind."),
    ].join("\n\n"),
    about: {
      introduction: P("Who you are professionally, in one paragraph."),
      background: P("Where you started, what got you into software, and what you studied or taught yourself."),
      philosophy: P("How you think about building software: the principles you won't compromise on and why."),
      journey: P("The arc of your career so far — the roles and projects that shaped you."),
      interests: P("The technical areas you're digging into: e.g. performance, databases, developer tooling."),
      personal: P("Optional — what you do away from the keyboard."),
    },
    principles: [
      { title: P("Principle one"), body: P("A short explanation of something you consistently do on projects, and the reason it matters.") },
      { title: P("Principle two"), body: P("Another working habit — e.g. how you handle scope, testing, or communication.") },
      { title: P("Principle three"), body: P("A third — keep these concrete rather than abstract.") },
    ],
    socials: [
      { label: "GitHub", url: "https://github.com/your-handle" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/your-handle" },
    ],
    resumeUrl: "",
    seo: { title: "", description: "", ogImage: "", keywords: [] },
  });

  const skills: [string, string, string][] = [
    ["frontend", "TypeScript", P("note")],
    ["frontend", "React", P("note")],
    ["frontend", "Next.js", P("note")],
    ["frontend", "Tailwind CSS", P("note")],
    ["backend", "Node.js", P("note")],
    ["backend", "REST APIs", P("note")],
    ["database", "MongoDB", P("note")],
    ["database", "PostgreSQL", P("note")],
    ["tools", "Git", P("note")],
    ["tools", "Docker", P("note")],
    ["tools", "Vercel", P("note")],
    ["other", "Technical SEO", P("note")],
  ];
  await Skill.insertMany(skills.map(([group, name, note], order) => ({ group, name, note, order })));

  await Experience.insertMany([
    {
      company: P("Company name"),
      role: P("Your current role"),
      location: P("City / Remote"),
      employmentType: "Full-time",
      startDate: new Date("2024-01-01"),
      current: true,
      summary: P("One or two sentences about the team, the product, and your remit."),
      responsibilities: [P("A responsibility — what you own"), P("Another responsibility")],
      achievements: [P("A concrete outcome you can stand behind")],
      technologies: ["TypeScript", "Next.js", "MongoDB"],
    },
    {
      company: P("Previous company"),
      role: P("Previous role"),
      location: P("City"),
      employmentType: "Full-time",
      startDate: new Date("2022-01-01"),
      endDate: new Date("2023-12-01"),
      current: false,
      summary: P("What you worked on here."),
      responsibilities: [P("A responsibility"), P("Another responsibility")],
      achievements: [],
      technologies: ["React", "Node.js"],
    },
  ]);

  await Education.create({
    institution: P("Institution"),
    qualification: P("Degree / qualification"),
    field: P("Field of study"),
    startYear: 2018,
    endYear: 2022,
    description: "",
  });

  await Certification.create({
    name: P("Certification name"),
    issuer: P("Issuer"),
    kind: "certification",
    date: new Date("2024-06-01"),
  });

  const projectBase = (n: number, featured: boolean, kind: string) => ({
    title: P(`Project ${["one", "two", "three", "four"][n - 1]}`),
    slug: `sample-project-${n}`,
    summary: P("One sentence: what it is, who it's for, and what makes it worth a look."),
    category: ["Web application", "Website", "Open source", "Web application"][n - 1],
    kind,
    technologies: [["Next.js", "TypeScript", "MongoDB"], ["Astro", "Tailwind CSS"], ["TypeScript", "Node.js"], ["React", "PostgreSQL"]][n - 1],
    year: 2026 - (n - 1),
    thumbnail: { url: `/placeholders/project-${n}.svg`, alt: `Placeholder image for project ${n}` },
    heroImage: { url: `/placeholders/project-${n}.svg`, alt: `Placeholder image for project ${n}` },
    gallery: [
      { url: "/placeholders/gallery-1.svg", alt: "Placeholder screenshot", caption: P("Caption for this screenshot") },
      { url: "/placeholders/gallery-2.svg", alt: "Placeholder screenshot", caption: P("Caption for this screenshot") },
    ],
    role: P("What you were responsible for on this project."),
    overview: P("A short overview of the project and its context."),
    problem: P("The problem the project set out to solve, and for whom."),
    solution: P("How you approached it, and the key decisions you made."),
    features: [P("Key feature"), P("Key feature"), P("Key feature")],
    challenges: P("A real difficulty you ran into and how you worked through it."),
    results: P("What happened after launch. Only include outcomes you can verify."),
    liveUrl: "",
    repoUrl: "",
    featured,
    published: true,
    order: n,
  });
  await Project.insertMany([
    projectBase(1, true, "application"),
    projectBase(2, true, "website"),
    projectBase(3, true, "library"),
    projectBase(4, false, "application"),
  ]);

  const [eng, notes] = await Category.insertMany([
    { name: "Engineering", slug: "engineering", description: "How things are built." },
    { name: "Notes", slug: "notes", description: "Shorter observations." },
  ]);

  const sampleBody = `${P("This is a sample article. Replace it in Admin → Blog.")}

Articles are written in Markdown. Headings become the table of contents automatically.

## A section heading

Regular paragraphs, **bold text**, \`inline code\` and [links](https://nextjs.org) all work.

- Lists render with accent dashes
- Like this one

### A sub-section

\`\`\`ts
export function greet(name: string) {
  return \`Hello, \${name}\`;
}
\`\`\`

> Block quotes are set large in the display serif.

## Another section

| Column | Column |
| ------ | ------ |
| Tables | work too |
`;
  const posts = [1, 2, 3].map((n) => ({
    title: P(`Sample article ${n}`),
    slug: `sample-article-${n}`,
    excerpt: P("A one or two sentence summary that makes someone want to read on."),
    content: sampleBody,
    cover: { url: `/placeholders/cover-${n}.svg`, alt: "Placeholder cover image" },
    category: n === 2 ? notes._id : eng._id,
    tags: ["sample"],
    status: "published",
    featured: n === 1,
    publishedAt: new Date(Date.UTC(2026, 10 - n, 12)),
    readingTime: readingTime(sampleBody),
  }));
  await Blog.insertMany(posts);
  console.log("✓ Placeholder content created. Replace it in /admin.");
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set.");
  await mongoose.connect(uri);
  await Promise.all([Admin, Profile, Project, Experience, Blog, Category, Skill, Education, Certification].map((m) => m.syncIndexes()));
  await seedAdmin();
  if (!adminOnly) await seedContent();
  await mongoose.disconnect();
}

main().catch(async (err) => {
  console.error("✗ Seed failed:", err instanceof Error ? err.message : err);
  await mongoose.disconnect();
  process.exit(1);
});
