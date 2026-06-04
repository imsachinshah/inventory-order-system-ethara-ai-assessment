import { Eye, Plus, Trash2 } from "lucide-react";
import { dateTime, EmptyState, money } from "../components/Common";

export default function Orders({ orders, onAdd, onView, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Sales activity</span>
          <h2>Orders</h2>
        </div>
        <button className="primary-button" onClick={onAdd}>
          <Plus size={18} />
          Create order
        </button>
      </div>
      {orders.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Date</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>#{order.id}</strong>
                  </td>
                  <td>{order.customer.full_name}</td>
                  <td>
                    {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                  </td>
                  <td>{money(order.total_amount)}</td>
                  <td>{dateTime(order.created_at)}</td>
                  <td className="actions">
                    <button
                      onClick={() => onView(order)}
                      aria-label={`View order ${order.id}`}
                    >
                      <Eye size={17} />
                    </button>
                    <button
                      className="danger"
                      onClick={() => onDelete(order)}
                      aria-label={`Cancel order ${order.id}`}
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
          title="No orders yet"
          text="Create an order to record a sale and reduce inventory."
        />
      )}
    </section>
  );
}
