import { useState } from "react";

import {
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import "../styles/Shopowner.css";

/* LOCAL IMAGES */
import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";
import product7 from "../assets/product7.jpg";
function Shopowner() {
  const [activePage, setActivePage] = useState("products");

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Sony Headphones",
      price: "120 000 FCFA",
      stock: 4,
      image: product1,
      category: "Audio",
    },

    {
      id: 2,
      name: "Smart Watch",
      price: "85 000 FCFA",
      stock: 7,
      image: product2,
      category: "Wearables",
    },

    {
      id: 3,
      name: "Gaming Laptop",
      price: "650 000 FCFA",
      stock: 2,
      image: product3,
      category: "Computers",
    },

    {
      id: 4,
      name: "Bluetooth Speaker",
      price: "55 000 FCFA",
      stock: 10,
      image: product4,
      category: "Audio",
    },
     {
      id: 5,
      name: "Sony Headphones",
      price: "120 000 FCFA",
      stock: 4,
      image: product1,
      category: "Audio",
    },
     {
      id: 6,
      name: "Sony Headphones",
      price: "120 000 FCFA",
      stock: 4,
      image: product1,
      category: "Audio",
    },
     {
      id: 7,
      name: "Sony Headphones",
      price: "120 000 FCFA",
      stock: 4,
      image: product1,
      category: "Audio",
    },
     {
      id: 8,
      name: "Sony Headphones",
      price: "120 000 FCFA",
      stock: 4,
      image: product1,
      category: "Audio",
    },
  ]);

  return (
    <div className="dashboard-layout">

      {/* MAIN CONTENT */}

      <main className="main-content">

        {/* PRODUCTS PAGE */}

        {activePage === "products" && (
          <div>

            <div className="page-header">

              <div>
                <h1>My Products</h1>
                <p>Manage your store products</p>
              </div>

              <button className="add-product-btn">
                <Plus size={20} />
                Add Product
              </button>

            </div>

            <div className="products-grid">

              {products.map((product) => (
                <div className="product-card" key={product.id}>

                  <div className="product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <span className="stock-badge">
                      Stock {product.stock}
                    </span>

                  </div>

                  <div className="product-info">

                    <span className="category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <h2>{product.price}</h2>

                    <div className="product-actions">

                      <button className="edit-btn">
                        <Pencil size={16} />
                        Edit
                      </button>

                      <button className="delete-btn">
                        <Trash2 size={16} />
                        Delete
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>
        )}

        {/* ORDERS */}

        {activePage === "orders" && (
          <div className="placeholder-page">
            <h1>Orders Page</h1>
          </div>
        )}

        {/* CLIENTS */}

        {activePage === "clients" && (
          <div className="placeholder-page">
            <h1>Clients Page</h1>
          </div>
        )}

        {/* STORES */}

        {activePage === "stores" && (
          <div className="placeholder-page">
            <h1>Stores Page</h1>
          </div>
        )}

        {/* SETTINGS */}

        {activePage === "settings" && (
          <div className="placeholder-page">
            <h1>Settings Page</h1>
          </div>
        )}

      </main>
    </div>
  );
}

export default Shopowner;