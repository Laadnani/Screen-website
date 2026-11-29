import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Track = "saas" | "flutter" | "web";

export type Screenshot = { src: string; caption: string };

export type ProjectMeta = {
  slug: string;
  title: string;
  tagline: string;
  tracks: Track[];
  status: string;
  year: string;
  role: string;
  platforms: string;
  languages?: string;
  stack: string[];
  cardTags: string[];
  featured: boolean;
  order: number;
  /** Shown in a browser frame on the card and at the top of the project page. */
  cover?: string;
  coverLabel?: string;
  /** Drawn stand-in used until real screenshots exist. */
  placeholder?: "crossword" | "wave" | "word" | "shop";
  screenshots?: Screenshot[];
  links?: { live?: string; repo?: string; appStore?: string; playStore?: string };
  scope?: string;
  /** A live, interactive build shown in a phone frame instead of the cover. */
  demo?: Demo;
  /** A client's path, shown as a sticky stepper beside the case study. */
  steps?: Step[];
  /** Heading shown above the steps. */
  stepsTitle?: string;
  /** Questions and answers at the bottom of the page. */
  faq?: Faq[];
  /** Buttons under the header facts, e.g. "Try the live demo". */
  actions?: Action[];
  /** "Why ..." section for the reader the page is written for: key points with sourced figures. */
  pitch?: Pitch;
  /** What the product can include, each marked as in the demo or as an add-on. */
  features?: Features;
};

export type Action = { label: string; href: string; primary?: boolean };

export type Source = { label: string; url: string };

export type PitchPoint = {
  title: string;
  text: string;
  /** A short figure shown large above the title, e.g. "18% vs 4%". */
  stat?: string;
  source?: Source;
};

export type Pitch = { title: string; intro?: string; points: PitchPoint[]; note?: string };

export type Feature = { title: string; text: string; addOn?: boolean };

export type Features = { title: string; intro?: string; items: Feature[] };

export type Step = {
  title: string;
  /** One or two sentences: what happens and what the client gets. */
  text: string;
  /** What this demo shows for the step. */
  inDemo?: string;
};

export type Faq = { q: string; a: string };

export type DemoAccount = { label: string; email: string; password?: string };

export type Demo = {
  /** Address loaded in the phone frame, e.g. /demos/shoe-store/?embed=1 */
  src: string;
  /** Full-page demo on this site, e.g. /projects/<slug>/demo/ (phones open `src` directly) */
  fullScreen: string;
  /** False until the demo build has been added under public/. */
  ready: boolean;
  /** Shown under the demo: what the demo is and is not. */
  disclaimer?: string;
  accounts?: DemoAccount[];
  tips?: string[];
};

export type Project = ProjectMeta & { body: string };

const DIR = path.join(process.cwd(), "content", "projects");

export function getProjects(): Project[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(DIR, file), "utf8");
      const { data, content } = matter(raw);
      return { ...(data as Omit<ProjectMeta, "slug">), slug: file.replace(/\.mdx$/, ""), body: content };
    })
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export const TRACK_LABEL: Record<Track, string> = { saas: "SaaS", flutter: "Flutter", web: "Web" };
