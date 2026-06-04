import { Plus, Trash2 } from "lucide-react";
import { EmptyState } from "../components/Common";

export default function Customers({ customers, onAdd, onDelete }) {
  return (
    <section className="panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Relationships</span>
          <h2>Customers</h2>
        </div>
        <button className="primary-button" onClick={onAdd}>
          <Plus size={18} />
          Add customer
        </button>
      </div>
      {customers.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <strong>{customer.full_name}</strong>
                  </td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td className="actions">
                    <button
                      className="danger"
                      onClick={() => onDelete(customer)}
                      aria-label={`Delete ${customer.full_name}`}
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
          title="No customers yet"
          text="Add a customer before creating an order."
        />
      )}
    </section>
  );
}
