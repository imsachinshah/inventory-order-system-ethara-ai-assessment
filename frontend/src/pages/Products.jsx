import { Pencil, Plus, Trash2 } from "lucide-react";
import { EmptyState, money } from "../components/Common";

export default function Products({ products, onAdd, onEdit, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Catalog</span>
          <h2>Products</h2>
        </div>
        <button className="primary-button" onClick={onAdd}>
          <Plus size={18} />
          Add product
        </button>
      </div>
      {products.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Stock</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <strong>{product.name}</strong>
                  </td>
                  <td>
                    <span className="code">{product.sku}</span>
                  </td>
                  <td>{money(product.price)}</td>
                  <td>
                    <span
                      className={`badge ${product.quantity <= 5 ? "warning" : "success"}`}
                    >
                      {product.quantity} units
                    </span>
                  </td>
                  <td className="actions">
                    <button
                      onClick={() => onEdit(product)}
                      aria-label={`Edit ${product.name}`}
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      className="danger"
                      onClick={() => onDelete(product)}
                      aria-label={`Delete ${product.name}`}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="No products yet"
          text="Add your first product to begin tracking inventory."
        />
      )}
    </section>
  );
}
