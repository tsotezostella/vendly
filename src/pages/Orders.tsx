
import { useState } from "react";
import {
  Plus,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
} from "lucide-react";

import "../styles/Orders.css";

function Orders() {
  const [activeMenu] = useState("orders");

  const orders = [
    {
      id: "ORD-1001",
      customer: "Emmanuel Kamga",
      product: "Mahogany Dining Table",
      amount: "125 000 FCFA",
      status: "Shipped",
    },

    {
      id: "ORD-1002",
      customer: "Sophie Ndongo",
      product: "Wooden Chair Set",
      amount: "48 000 FCFA",
      status: "Confirmed",
    },

    {
      id: "ORD-1003",
      customer: "Armel Tchoua",
      product: "Classic Bookshelf",
      amount: "89 000 FCFA",
      status: "Pending",
    },

    {
      id: "ORD-1004",
      customer: "Junior Foka",
      product: "Office Desk",
      amount: "65 000 FCFA",
      status: "Cancelled",
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return <Clock size={16} />;

      case "Confirmed":
        return <CheckCircle size={16} />;

      case "Shipped":
        return <Truck size={16} />;

      case "Cancelled":
        return <XCircle size={16} />;

      default:
        return null;
    }
  };

  return (
    <div className="dashboard">

      <main className="main-content">

        {activeMenu === "orders" && (
          <>

            {/* HEADER */}

            <div className="content-header">

              <div>
                <h1>Orders</h1>

                <p>
                  Track all customer orders
                  and delivery states
                </p>
              </div>

              <button className="add-btn">
                <Plus size={18} />
                New Order
              </button>

            </div>

            {/* TABLE */}

            <div className="table-container">

              <table className="orders-table">

                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {orders.map((order) => (
                    <tr key={order.id}>

                      <td>{order.id}</td>

                      <td>{order.customer}</td>

                      <td>{order.product}</td>

                      <td>{order.amount}</td>

                      <td>
                        <div
                          className={`status ${order.status.toLowerCase()}`}
                        >
                          {getStatusIcon(order.status)}

                          <span>{order.status}</span>
                        </div>
                      </td>

                      <td>

                        <div className="table-actions">

                          <button className="view-btn">
                            View
                          </button>

                          <button className="update-btn">
                            Update
                          </button>

                        </div>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </>
        )}

      </main>

    </div>
  );
}

export default Orders;

