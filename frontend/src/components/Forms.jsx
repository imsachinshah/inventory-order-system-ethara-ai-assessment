import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { money } from "./Common";

export function ProductForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial || { name: "", sku: "", price: "", quantity: "" },
  );
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ ...form, quantity: Number(form.quantity) });
      }}
    >
      <div className="form-grid">
        <Field
          label="Product name"
          name="name"
          value={form.name}
          onChange={update}
          required
        />
        <Field
          label="SKU / code"
          name="sku"
          value={form.sku}
          onChange={update}
          required
        />
        <Field
          label="Price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          value={form.price}
          onChange={update}
          required
        />
        <Field
          label="Quantity in stock"
          name="quantity"
          type="number"
          min="0"
          value={form.quantity}
          onChange={update}
          required
        />
      </div>
      <FormActions
        onCancel={onCancel}
        label={initial ? "Update product" : "Add product"}
      />
    </form>
  );
}

export function CustomerForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({ full_name: "", email: "", phone: "" });
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(form);
      }}
    >
      <div className="form-grid">
        <Field
          label="Full name"
          name="full_name"
          value={form.full_name}
          onChange={update}
          required
        />
        <Field
          label="Email address"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          required
        />
        <Field
          label="Phone number"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={update}
          required
        />
      </div>
      <FormActions onCancel={onCancel} label="Add customer" />
    </form>
  );
}

export function OrderForm({ customers, products, onSubmit, onCancel }) {
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([{ product_id: "", quantity: 1 }]);
  const updateItem = (index, key, value) =>
    setItems(
      items.map((item, i) => (i === index ? { ...item, [key]: value } : item)),
    );
  const total = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === Number(item.product_id));
    return (
      sum + (product ? Number(product.price) * Number(item.quantity || 0) : 0)
    );
  }, 0);
  const chosenIds = items
    .map((item) => Number(item.product_id))
    .filter(Boolean);
  const allProductsUsed = chosenIds.length >= products.length;
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({
          customer_id: Number(customerId),
          items: items.map((item) => ({
            product_id: Number(item.product_id),
            quantity: Number(item.quantity),
          })),
        });
      }}
    >
      <label htmlFor="customer_id">Customer</label>
      <select
        id="customer_id"
        value={customerId}
        onChange={(event) => setCustomerId(event.target.value)}
        required
      >
        <option value="">Select customer</option>
        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.full_name}
          </option>
        ))}
      </select>
      <div className="order-items">
        <div className="order-items-title">
          <strong>Order items</strong>
          <button
            type="button"
            className="text-button"
            disabled={allProductsUsed}
            onClick={() =>
              setItems([...items, { product_id: "", quantity: 1 }])
            }
          >
            <Plus size={16} />
            Add item
          </button>
        </div>
        {items.map((item, index) => {
          const availableProducts = products.filter(
            (product) =>
              product.id === Number(item.product_id) ||
              !chosenIds.includes(product.id),
          );
          return (
            <div className="order-item-row" key={index}>
              <select
                aria-label={`Product ${index + 1}`}
                value={item.product_id}
                onChange={(event) =>
                  updateItem(index, "product_id", event.target.value)
                }
                required
              >
                <option value="">Select product</option>
                {availableProducts.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} ({product.quantity} available)
                  </option>
                ))}
              </select>
              <input
                aria-label={`Quantity ${index + 1}`}
                type="number"
                min="1"
                value={item.quantity}
                onChange={(event) =>
                  updateItem(index, "quantity", event.target.value)
                }
                required
              />
              <button
                type="button"
                className="icon-button danger"
                disabled={items.length === 1}
                onClick={() => setItems(items.filter((_, i) => i !== index))}
                aria-label={`Remove item ${index + 1}`}
              >
                <Trash2 size={17} />
              </button>
            </div>
          );
        })}
      </div>
      <div className="order-total">
        <span>Estimated total</span>
        <strong>{money(total)}</strong>
      </div>
      <FormActions onCancel={onCancel} label="Create order" />
    </form>
  );
}

function Field({ label, name, ...props }) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} {...props} />
    </div>
  );
}

function FormActions({ onCancel, label }) {
  return (
    <div className="form-actions">
      <button type="button" className="secondary-button" onClick={onCancel}>
        Cancel
      </button>
      <button type="submit" className="primary-button">
        {label}
      </button>
    </div>
  );
}
