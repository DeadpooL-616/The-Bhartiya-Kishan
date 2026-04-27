import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <article className={`product-card product-card--${product.accent}`}>
      <div className="product-card__top">
        <span className="product-chip">{product.category}</span>
        <span className="product-rating">{product.rating} star</span>
      </div>

      <div className="product-card__body">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
      </div>

      <dl className="product-meta">
        <div>
          <dt>Seller</dt>
          <dd>{product.seller}</dd>
        </div>
        <div>
          <dt>Region</dt>
          <dd>{product.region}</dd>
        </div>
        <div>
          <dt>Dispatch</dt>
          <dd>{product.delivery}</dd>
        </div>
      </dl>

      <div className="product-card__bottom">
        <div>
          <strong>Rs. {product.price}</strong>
          <span>{product.unit}</span>
        </div>
        <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
      </div>

      <p className="product-carbon">{product.carbonTag}</p>
    </article>
  );
}
