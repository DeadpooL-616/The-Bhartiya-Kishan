import { Link } from "react-router-dom";
import { impactMetrics, producerStories, products } from "../data/products";
import { ProductCard } from "../components/ProductCard";

const featuredProducts = products.slice(0, 4);

export function HomePage() {
  return (
    <div className="page page-home">
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">Farmer to family commerce</span>
          <h1>Buy your daily groceries from the people who actually grow them.</h1>
          <p>
            The Bhartiya Kishan gives farmers a direct digital shelf and gives customers fresher
            essentials, cleaner pricing, and real producer stories behind every order.
          </p>

          <div className="hero__actions">
            <Link className="button button--primary" to="/marketplace">
              Explore marketplace
            </Link>
            <Link className="button button--secondary" to="/producers">
              Meet the farmers
            </Link>
          </div>

          <div className="hero-trust">
            {impactMetrics.map((metric) => (
              <div key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__panel">
          <div className="signal-card">
            <span>Today&apos;s live basket</span>
            <strong>17 farms dispatching this evening</strong>
            <p>Greens, grains, dairy, spices, and seasonal fruit all packed closer to source.</p>
          </div>
          <div className="route-card">
            <span>Why this model works</span>
            <ul>
              <li>Customers discover transparent farm pricing.</li>
              <li>Producers keep more of the sale.</li>
              <li>Orders are grouped by route for better freshness.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="story-grid">
        <article className="story-card story-card--wide">
          <span className="eyebrow">Freshness you can track</span>
          <h2>Marketplace shelves built around harvest rhythm, not warehouse age.</h2>
          <p>
            Each listing includes source region, dispatch method, and seller identity so the
            grocery journey feels transparent and personal.
          </p>
        </article>
        <article className="story-card">
          <span className="eyebrow">Fair margins</span>
          <h3>More value stays with the producer.</h3>
          <p>Fewer intermediaries mean a stronger share of revenue reaches the farm household.</p>
        </article>
        <article className="story-card">
          <span className="eyebrow">Better household buying</span>
          <h3>Smart cart for weekly essentials.</h3>
          <p>Customers can mix staples, greens, and specialty produce in one flowing basket.</p>
        </article>
      </section>

      <section className="section-head">
        <div>
          <span className="eyebrow">Featured picks</span>
          <h2>Best-selling products from trusted growers</h2>
        </div>
        <Link className="section-link" to="/marketplace">
          View all produce
        </Link>
      </section>

      <section className="product-grid">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <section className="section-head">
        <div>
          <span className="eyebrow">Producer stories</span>
          <h2>The people behind the products</h2>
        </div>
      </section>

      <section className="producer-grid">
        {producerStories.map((story) => (
          <article className="producer-card" key={story.name}>
            <span>{story.title}</span>
            <h3>{story.name}</h3>
            <p>{story.copy}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
