import { useCallback, useEffect, useState } from "react";
import { api } from "./api";
import { Modal, Notice, dateTime, money } from "./components/Common";
import { CustomerForm, OrderForm, ProductForm } from "./components/Forms";
import Layout from "./components/Layout";
import Customers from "./pages/Customers";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";

export default function App() {
  const [active, setActive] = useState("dashboard");
  const [data, setData] = useState({
    products: [],
    customers: [],
    orders: [],
    summary: {},
  });
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState(null);

  const loadData = useCallback(async () => {
    try {
      const [products, customers, orders, summary] = await Promise.all([
        api("/products"),
        api("/customers"),
        api("/orders"),
        api("/dashboard"),
      ]);
      setData({ products, customers, orders, summary });
    } catch (error) {
      setNotice({ type: "error", message: error.message });
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const mutate = async (path, options, message) => {
    try {
      await api(path, options);
      setModal(null);
      setNotice({ type: "success", message });
      await loadData();
    } catch (error) {
      setNotice({ type: "error", message: error.message });
    }
  };

  return (
    <Layout active={active} onNavigate={setActive}>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {active === "dashboard" && (
        <Dashboard summary={data.summary} products={data.products} />
      )}
      {active === "products" && (
        <Products
          products={data.products}
          onAdd={() => setModal({ type: "product" })}
          onEdit={(product) => setModal({ type: "product", product })}
          onDelete={(product) =>
            confirm(`Delete ${product.name}?`) &&
            mutate(
              `/products/${product.id}`,
              { method: "DELETE" },
              "Product deleted",
            )
          }
        />
      )}
      {active === "customers" && (
        <Customers
          customers={data.customers}
          onAdd={() => setModal({ type: "customer" })}
          onDelete={(customer) =>
            confirm(`Delete ${customer.full_name}?`) &&
            mutate(
              `/customers/${customer.id}`,
              { method: "DELETE" },
              "Customer deleted",
            )
          }
        />
      )}
      {active === "orders" && (
        <Orders
          orders={data.orders}
          onAdd={() => setModal({ type: "order" })}
          onView={(order) => setModal({ type: "order-detail", order })}
          onDelete={(order) =>
            confirm(`Cancel order #${order.id}? Stock will be restored.`) &&
            mutate(
              `/orders/${order.id}`,
              { method: "DELETE" },
              "Order cancelled and stock restored",
            )
          }
        />
      )}
      {modal?.type === "product" && (
        <Modal
          title={modal.product ? "Edit product" : "Add product"}
          onClose={() => setModal(null)}
        >
          <ProductForm
            initial={modal.product}
            onCancel={() => setModal(null)}
            onSubmit={(payload) =>
              mutate(
                modal.product ? `/products/${modal.product.id}` : "/products",
                {
                  method: modal.product ? "PUT" : "POST",
                  body: JSON.stringify(payload),
                },
                modal.product ? "Product updated" : "Product added",
              )
            }
          />
        </Modal>
      )}
      {modal?.type === "customer" && (
        <Modal title="Add customer" onClose={() => setModal(null)}>
          <CustomerForm
            onCancel={() => setModal(null)}
            onSubmit={(payload) =>
              mutate(
                "/customers",
                { method: "POST", body: JSON.stringify(payload) },
                "Customer added",
              )
            }
          />
        </Modal>
      )}
      {modal?.type === "order" && (
        <Modal title="Create order" onClose={() => setModal(null)}>
          <OrderForm
            customers={data.customers}
            products={data.products}
            onCancel={() => setModal(null)}
            onSubmit={(payload) =>
              mutate(
                "/orders",
                { method: "POST", body: JSON.stringify(payload) },
                "Order created and stock updated",
              )
            }
          />
        </Modal>
      )}
      {modal?.type === "order-detail" && (
        <Modal
          title={`Order #${modal.order.id}`}
          onClose={() => setModal(null)}
        >
          <div className="detail-grid">
            <div>
              <span>Customer</span>
              <strong>{modal.order.customer.full_name}</strong>
            </div>
            <div>
              <span>Created</span>
              <strong>{dateTime(modal.order.created_at)}</strong>
            </div>
          </div>
          <div className="detail-items">
            {modal.order.items.map((item) => (
              <div key={item.id}>
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <strong>{money(item.line_total)}</strong>
              </div>
            ))}
          </div>
          <div className="order-total">
            <span>Total</span>
            <strong>{money(modal.order.total_amount)}</strong>
          </div>
        </Modal>
      )}
    </Layout>
  );
}
