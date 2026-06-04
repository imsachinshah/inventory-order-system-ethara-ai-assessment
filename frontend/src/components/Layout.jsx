import {
  Boxes,
  LayoutDashboard,
  Menu,
  ShoppingCart,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["products", "Products", Boxes],
  ["customers", "Customers", Users],
  ["orders", "Orders", ShoppingCart],
];

export default function Layout({ active, onNavigate, children }) {
  const [open, setOpen] = useState(false);

  const navigate = (key) => {
    onNavigate(key);
    setOpen(false);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Boxes size={22} />
          </div>
          <div>
            <strong>StockFlow</strong>
            <span>Inventory control</span>
          </div>
          <button
            className="icon-button mobile-only"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>
        <nav aria-label="Main navigation">
          {navItems.map(([key, label, Icon]) => (
            <button
              key={key}
              className={active === key ? "active" : ""}
              onClick={() => navigate(key)}
            >
              <Icon size={19} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-foot">
          <span className="status-dot" />
          API connected
        </div>
      </aside>
      <main>
        <header className="topbar">
          <button
            className="icon-button mobile-only"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
          <div>
            <p>Operations workspace</p>
            <h1>{navItems.find(([key]) => key === active)?.[1]}</h1>
          </div>
        </header>
        <div className="page-content">{children}</div>
      </main>
      {open && (
        <button
          className="backdrop"
          onClick={() => setOpen(false)}
          aria-label="Close menu overlay"
        />
      )}
    </div>
  );
}
