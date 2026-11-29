import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, getProjects } from "@/lib/projects";
import { AppDemo } from "@/components/AppDemo";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

/** One full-screen demo page per project that has a ready live demo. */
export function generateStaticParams() {
  return getProjects()
    .filter((p) => p.demo?.ready)
    .map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: `Live demo · ${p.title}`, description: p.tagline };
}

export default async function DemoPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.demo?.ready) notFound();

  return (
    <>
      <Link className="back" href={`/projects/${p.slug}/`}>← Back to the project</Link>
      <header className="p-head demo-head">
        <h1>Live demo</h1>
        <p className="lede">{p.title}. The app runs in your browser on demo data and starts fresh on every visit.</p>
      </header>
      <AppDemo demo={p.demo} title={p.title} autoStart showFullScreen={false} />
      <div className="next">
        <Link className="back" style={{ margin: 0 }} href={`/projects/${p.slug}/`}>← Back to the project</Link>
        <a className="back" style={{ margin: 0 }} href={site.upwork} target="_blank" rel="noopener noreferrer">Contact me on Upwork ↗</a>
      </div>
    </>
  );
}
