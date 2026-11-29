import Link from "next/link";

export const metadata = { title: "Page not found" };

/** 404 page in the site's own theme (replaces Next.js's default). */
export default function NotFound() {
  return (
    <header className="hero not-found">
      <div className="eyebrow">404 · page not found</div>
      <h1>
        This page <span className="f">doesn&apos;t exist</span>.
      </h1>
      <p>The link may be old or mistyped. The projects are one click away.</p>
      <div className="row">
        <Link className="btn btn-primary" href="/#projects">See projects</Link>
        <Link className="btn btn-ghost" href="/#contact">Contact me</Link>
      </div>
    </header>
  );
}
