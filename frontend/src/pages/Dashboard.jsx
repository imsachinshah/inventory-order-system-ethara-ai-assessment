import {
  Boxes,
  PackageSearch,
  ShoppingCart,
  TriangleAlert,
  Users,
} from "lucide-react";

const cards = [
  ["total_products", "Total products", Boxes, "purple"],
  ["total_customers", "Customers", Users, "blue"],
  ["total_orders", "Orders", ShoppingCart, "orange"],
  ["low_stock_products", "Low stock", TriangleAlert, "red"],
];

export default function Dashboard({ summary, products }) {
  const lowStock = products.filter((product) => product.quantity <= 5);
  return (
    <>
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Inventory overview</span>
          <h2>Stay ahead of every order.</h2>
          <p>
            Monitor stock, customers, and sales activity from one operational
            dashboard.
          </p>
        </div>
        <PackageSearch size={94} strokeWidth={1.2} />
      </section>
      <section className="stat-grid">
        {cards.map(([key, label, Icon, color]) => (
          <article className="stat-card" key={key}>
            <div className={`stat-icon ${color}`}>
              <Icon size={21} />
            </div>
            <span>{label}</span>
            <strong>{summary[key] ?? 0}</strong>
          </article>
        ))}
      </section>
      <section className="panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">Attention needed</span>
            <h2>Low stock products</h2>
          </div>
        </div>
        {lowStock.length ? (
          <div className="stock-list">
            {lowStock.map((product) => (
              <div key={product.id}>
                <div>
                  <strong>{product.name}</strong>
                  <span>{product.sku}</span>
                </div>
                <b>{product.quantity} left</b>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>Stock levels look healthy</h3>
            <p>No products are at or below five units.</p>
          </div>
        )}
      </section>
    </>
  );
}
