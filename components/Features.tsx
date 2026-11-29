import type { Features as FeaturesData } from "@/lib/projects";

/** What the product can include: built in the demo, or added on request. */
export function Features({ features }: { features: FeaturesData }) {
  return (
    <section className="features" aria-labelledby="features-title">
      <h2 id="features-title">{features.title}</h2>
      {features.intro && <p className="pitch-intro">{features.intro}</p>}
      <ul className="feature-grid">
        {features.items.map((f) => (
          <li key={f.title} className={f.addOn ? "feature add-on" : "feature"}>
            <span className={f.addOn ? "feature-tag tag-add" : "feature-tag tag-demo"}>
              {f.addOn ? "Add-on" : "In the demo"}
            </span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
