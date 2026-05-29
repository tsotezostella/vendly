// store.tsx
import { useState } from "react";
import {
  Store,
  Plus,
  MapPin,
  ShoppingBag,
  Eye,
  Pencil,
} from "lucide-react";

import "../styles/Stores.css";

function Stores() {
  const [stores] = useState([
    {
      id: 1,
      name: "Vendly Electronics",
      location: "Douala, Cameroon",
      products: 48,
      visitors: 1200,
      image:
        "https://images.unsplash.com/photo-1515169067868-5387ec356754?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 2,
      name: "Modern Fashion Hub",
      location: "Yaounde, Cameroon",
      products: 86,
      visitors: 2400,
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    },

    {
      id: 3,
      name: "Luxury Furniture Store",
      location: "Bafoussam, Cameroon",
      products: 32,
      visitors: 850,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
  ]);

  return (
    <div className="stores-page">

      {/* HEADER */}

      <div className="stores-header">

        <div>
          <h1>My Stores</h1>
          <p>
            Manage all your stores from one dashboard
          </p>
        </div>

        <button className="add-store-btn">
          <Plus size={20} />
          Add Store
        </button>

      </div>

      {/* STORES GRID */}

      <div className="stores-grid">

        {stores.map((store) => (
          <div className="store-card" key={store.id}>

            {/* IMAGE */}

            <div className="store-image">

              <img
                src={store.image}
                alt={store.name}
              />

              <div className="store-overlay">
                <button>
                  <Eye size={18} />
                </button>

                <button>
                  <Pencil size={18} />
                </button>
              </div>

            </div>

            {/* CONTENT */}

            <div className="store-content">

              <div className="store-top">

                <div className="store-icon">
                  <Store size={20} />
                </div>

                <span className="status">
                  Active
                </span>

              </div>

              <h2>{store.name}</h2>

              <div className="store-location">

                <MapPin size={16} />

                <span>{store.location}</span>

              </div>

              {/* STATS */}

              <div className="store-stats">

                <div className="stat-box">

                  <ShoppingBag size={18} />

                  <div>
                    <h4>{store.products}</h4>
                    <p>Products</p>
                  </div>

                </div>

                <div className="stat-box">

                  <Eye size={18} />

                  <div>
                    <h4>{store.visitors}</h4>
                    <p>Visitors</p>
                  </div>

                </div>

              </div>

              {/* ACTIONS */}

              <div className="store-actions">

                <button className="view-btn">
                  View Store
                </button>

                <button className="manage-btn">
                  Manage
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Stores;