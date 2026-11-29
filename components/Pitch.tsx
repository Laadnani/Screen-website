import type { Pitch as PitchData } from "@/lib/projects";

/** Key points for the reader the page is written for, with sourced figures. */
export function Pitch({ pitch }: { pitch: PitchData }) {
  return (
    <section className="pitch" aria-labelledby="pitch-title">
      <h2 id="pitch-title">{pitch.title}</h2>
      {pitch.intro && <p className="pitch-intro">{pitch.intro}</p>}
      <div className="pitch-grid">
        {pitch.points.map((pt) => (
          <div key={pt.title} className="pitch-card">
            {pt.stat && <span className="pitch-stat">{pt.stat}</span>}
            <h3>{pt.title}</h3>
            <p>{pt.text}</p>
            {pt.source && (
              <a className="pitch-source" href={pt.source.url} target="_blank" rel="noopener noreferrer">
                Source: {pt.source.label} ↗
              </a>
            )}
          </div>
        ))}
      </div>
      {pitch.note && <p className="pitch-note">{pitch.note}</p>}
    </section>
  );
}
