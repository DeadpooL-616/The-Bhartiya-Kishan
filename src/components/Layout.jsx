import { useState } from "react";
import { CartDrawer } from "./cart/CartDrawer";
import { Header } from "./Header";

export function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="shell">
      <div className="backdrop backdrop-one" />
      <div className="backdrop backdrop-two" />
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} />
      <main>{children}</main>
      <footer className="site-footer">
        <p>The Bhartiya Kishan bridges home kitchens and independent Indian producers.</p>
        <p>Fair pricing, shorter supply chains, and food with a real story.</p>
      </footer>
      <CartDrawer />
    </div>
  );
}
