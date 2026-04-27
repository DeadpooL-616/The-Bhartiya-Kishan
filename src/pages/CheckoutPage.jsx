import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart, selectCartItems, selectCartTotal } from "../features/cart/cartSlice";

export function CheckoutPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const deliveryFee = items.length ? 49 : 0;
  const platformFee = items.length ? 12 : 0;
  const total = subtotal + deliveryFee + platformFee;

  return (
    <div className="page">
      <section className="checkout-layout">
        <div className="checkout-panel">
          <span className="eyebrow">Checkout</span>
          <h1>Review your farm-to-home basket.</h1>
          <p>
            Orders are grouped by route and dispatched directly from producers once the basket is
            confirmed.
          </p>

          <div className="checkout-list">
            {items.length === 0 ? (
              <div className="empty-state empty-state--tight">
                <h3>Your cart is empty right now.</h3>
                <p>Browse the marketplace to start building a weekly grocery order.</p>
                <Link className="button button--primary" to="/marketplace">
                  Go to marketplace
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <article className="checkout-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <span>
                      {item.seller} · {item.quantity} x {item.unit}
                    </span>
                  </div>
                  <strong>Rs. {item.price * item.quantity}</strong>
                </article>
              ))
            )}
          </div>
        </div>

        <aside className="summary-card">
          <span className="eyebrow">Order summary</span>
          <div className="summary-line">
            <span>Subtotal</span>
            <strong>Rs. {subtotal}</strong>
          </div>
          <div className="summary-line">
            <span>Delivery coordination</span>
            <strong>Rs. {deliveryFee}</strong>
          </div>
          <div className="summary-line">
            <span>Platform support</span>
            <strong>Rs. {platformFee}</strong>
          </div>
          <div className="summary-line summary-line--total">
            <span>Total payable</span>
            <strong>Rs. {total}</strong>
          </div>

          <button
            className="button button--primary button--full"
            disabled={!items.length}
            onClick={() => dispatch(clearCart())}
          >
            {items.length ? "Place direct order request" : "Add products to continue"}
          </button>

          <p className="summary-note">
            This demo clears the cart after confirming the order request so you can test the flow
            again.
          </p>
        </aside>
      </section>
    </div>
  );
}
