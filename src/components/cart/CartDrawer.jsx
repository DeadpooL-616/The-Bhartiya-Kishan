import { useDispatch, useSelector } from "react-redux";
import {
  closeCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartItems,
  selectCartOpen,
  selectCartTotal,
} from "../../features/cart/cartSlice";
import { Link } from "react-router-dom";

export function CartDrawer() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartOpen);

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "cart-overlay--visible" : ""}`}
        onClick={() => dispatch(closeCart())}
      />

      <aside className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`}>
        <div className="cart-drawer__header">
          <div>
            <span className="eyebrow">Household basket</span>
            <h2>Your Cart</h2>
          </div>
          <button onClick={() => dispatch(closeCart())}>Close</button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="empty-cart">
              <p>Your basket is still empty.</p>
              <span>Add produce from independent farmers to start your order.</span>
            </div>
          ) : (
            items.map((item) => (
              <article className="cart-item" key={item.id}>
                <div>
                  <strong>{item.name}</strong>
                  <p>
                    {item.seller} · {item.unit}
                  </p>
                </div>
                <div className="cart-item__meta">
                  <span>Rs. {item.price * item.quantity}</span>
                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))
          )}
        </div>

        <div className="cart-drawer__footer">
          <div>
            <span>Total</span>
            <strong>Rs. {total}</strong>
          </div>
          <Link className="checkout-link" to="/checkout" onClick={() => dispatch(closeCart())}>
            Continue to checkout
          </Link>
        </div>
      </aside>
    </>
  );
}
