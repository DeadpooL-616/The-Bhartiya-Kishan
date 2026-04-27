import { producerStories, products } from "../data/products";

const producerStats = [
  { label: "Average payout speed", value: "48 hours" },
  { label: "Repeat household customers", value: "71%" },
  { label: "Packaging waste reduction", value: "31%" },
];

export function ProducersPage() {
  return (
    <div className="page">
      <section className="farmers-hero">
        <div>
          <span className="eyebrow">Farmer network</span>
          <h1>Designed so growers can sell with identity, transparency, and dignity.</h1>
          <p>
            Instead of disappearing behind a commodity label, each producer gets a visible profile,
            pricing power, and a repeat customer base.
          </p>
        </div>

        <div className="stats-column">
          {producerStats.map((stat) => (
            <article key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="producer-grid">
        {producerStories.map((story) => (
          <article className="producer-card producer-card--feature" key={story.name}>
            <span>{story.title}</span>
            <h2>{story.name}</h2>
            <p>{story.copy}</p>
          </article>
        ))}
      </section>

      <section className="sourcing-board">
        <div className="section-head">
          <div>
            <span className="eyebrow">Current sourcing map</span>
            <h2>Products flowing through the direct network</h2>
          </div>
        </div>

        <div className="sourcing-table">
          {products.map((product) => (
            <div className="sourcing-row" key={product.id}>
              <strong>{product.name}</strong>
              <span>{product.seller}</span>
              <span>{product.region}</span>
              <span>{product.delivery}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
