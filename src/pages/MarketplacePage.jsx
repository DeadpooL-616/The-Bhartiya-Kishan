import { startTransition, useDeferredValue, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, products } from "../data/products";
import { ProductCard } from "../components/ProductCard";

export function MarketplacePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const deferredSearch = useDeferredValue(search);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const query = deferredSearch.trim().toLowerCase();
    const matchesSearch =
      !query ||
      [product.name, product.seller, product.region, product.category]
        .join(" ")
        .toLowerCase()
        .includes(query);

    return matchesCategory && matchesSearch;
  });

  const updateParams = (nextCategory, nextSearch) => {
    const params = new URLSearchParams();
    if (nextCategory !== "All") {
      params.set("category", nextCategory);
    }
    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim());
    }
    setSearchParams(params);
  };

  return (
    <div className="page">
      <section className="market-hero">
        <div>
          <span className="eyebrow">Marketplace</span>
          <h1>Shop a live catalog of direct-from-farm groceries.</h1>
          <p>
            Search by region, seller, or product type and add items to your cart with one tap.
          </p>
        </div>

        <div className="market-tools">
          <label className="search-box">
            <span>Search produce</span>
            <input
              type="search"
              placeholder="Try mango, Punjab, dal..."
              value={search}
              onChange={(event) => {
                const value = event.target.value;
                startTransition(() => {
                  setSearch(value);
                  updateParams(category, value);
                });
              }}
            />
          </label>

          <div className="filter-row">
            {categories.map((item) => (
              <button
                key={item}
                className={item === category ? "filter-pill filter-pill--active" : "filter-pill"}
                onClick={() => {
                  startTransition(() => {
                    setCategory(item);
                    updateParams(item, search);
                  });
                }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-head">
        <div>
          <span className="eyebrow">Available now</span>
          <h2>{filteredProducts.length} products ready for household orders</h2>
        </div>
      </section>

      <section className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      {filteredProducts.length === 0 ? (
        <section className="empty-state">
          <h3>No products match that search yet.</h3>
          <p>Try another category or a broader keyword to explore more farmer listings.</p>
        </section>
      ) : null}
    </div>
  );
}
