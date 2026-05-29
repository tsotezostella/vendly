import "../styles/AdminStores.css";

import {
  FaStore,
  FaCheckCircle,
  FaTimesCircle,
  FaSearch,
  FaEye,
  FaTrash,
} from "react-icons/fa";

function AdminStores() {

  const stores = [
    {
      id: "STR-1001",
      name: "ElectroPro Store",
      owner: "David Chen",
      location: "Douala",
      products: 84,
      revenue: "2.4M FCFA",
      status: "Active",
    },

    {
      id: "STR-1002",
      name: "Urban Fashion",
      owner: "Marie Dupont",
      location: "Yaoundé",
      products: 52,
      revenue: "1.1M FCFA",
      status: "Inactive",
    },

    {
      id: "STR-1003",
      name: "GreenLeaf Market",
      owner: "Sam Okafor",
      location: "Bafoussam",
      products: 34,
      revenue: "870K FCFA",
      status: "Active",
    },

    {
      id: "STR-1004",
      name: "HomeDecor Plus",
      owner: "Clara Schmidt",
      location: "Limbe",
      products: 19,
      revenue: "540K FCFA",
      status: "Inactive",
    },
  ];

  return (

    <div className="admin-stores">

      {/* =========================
          HEADER
      ========================= */}

      <div className="stores-header">

        <div>

          <h1>Stores Management</h1>

          <p>
            Monitor all registered stores
            across the platform
          </p>

        </div>

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search stores..."
          />

        </div>

      </div>

      {/* =========================
          STATS
      ========================= */}

      <div className="stores-stats">

        <div className="store-stat-card">

          <div className="stat-icon total">
            <FaStore />
          </div>

          <div>

            <h2>248</h2>

            <p>Total Stores</p>

          </div>

        </div>

        <div className="store-stat-card">

          <div className="stat-icon active">
            <FaCheckCircle />
          </div>

          <div>

            <h2>210</h2>

            <p>Active Stores</p>

          </div>

        </div>

        <div className="store-stat-card">

          <div className="stat-icon inactive">
            <FaTimesCircle />
          </div>

          <div>

            <h2>38</h2>

            <p>Inactive Stores</p>

          </div>

        </div>

      </div>

      {/* =========================
          TABLE
      ========================= */}

      <div className="stores-table-card">

        <div className="table-top">

          <h2>Registered Stores</h2>

          <button>
            Export Data
          </button>

        </div>

        <table>

          <thead>

            <tr>

              <th>STORE ID</th>

              <th>STORE NAME</th>

              <th>OWNER</th>

              <th>LOCATION</th>

              <th>PRODUCTS</th>

              <th>REVENUE</th>

              <th>STATUS</th>

              <th>ACTIONS</th>

            </tr>

          </thead>

          <tbody>

            {stores.map((store, index) => (

              <tr key={index}>

                <td>{store.id}</td>

                <td>{store.name}</td>

                <td>{store.owner}</td>

                <td>{store.location}</td>

                <td>{store.products}</td>

                <td>{store.revenue}</td>

                <td>

                  <span
                    className={`store-status ${store.status.toLowerCase()}`}
                  >
                    {store.status}
                  </span>

                </td>

                <td>

                  <div className="action-buttons">

                    <button className="view-btn">

                      <FaEye />

                    </button>

                    <button className="delete-btn">

                      <FaTrash />

                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminStores;