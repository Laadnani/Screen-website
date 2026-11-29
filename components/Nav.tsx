import Link from "next/link";
import { site } from "@/lib/site";

export function Nav() {
  return (
    <nav>
      <div className="wrap">
        <Link className="logo" href="/">
          <span className="mark">{site.initials}</span>
          {site.name}
        </Link>
        <div className="links">
          <Link href="/#projects">Projects</Link>
          <Link className="hide-sm" href="/#about">About</Link>
          <a href={site.upwork} target="_blank" rel="noopener noreferrer">Contact</a>
        </div>
      </div>
    </nav>
  );
}
