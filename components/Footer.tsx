import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <span className="row" style={{ gap: 14 }}>
        <a href={site.github}>GitHub</a>
        <a href={site.upwork} target="_blank" rel="noopener noreferrer">Upwork</a>
      </span>
    </footer>
  );
}
