import "../styles/MarketPlace.css";
import {
  ShoppingCart,
  Heart,
  Search,
  SlidersHorizontal,
} from "lucide-react";

/* IMPORT LOCAL IMAGES */
import headphones from "../assets/product1.jpg";
import airpods from "../assets/product2.jpg";
import tv from "../assets/product3.jpg";
import mouse from "../assets/product4.jpg";
import powerbank from "../assets/product5.jpg";
import ipad from "../assets/product6.jpg";
import headset from "../assets/product7.jpg";
import razer from "../assets/product8.jpg";

const products = [
  {
    id: 1,
    title: "Sony WH-1000XM5 Headphones",
    category: "Audio",
    price: "€349",
    rating: 4.9,
    reviews: 2847,
    image: headphones,
  },
  {
    id: 2,
    title: "Apple AirPods Pro 2",
    category: "Audio",
    price: "€249",
    rating: 4.8,
    reviews: 5621,
    image: airpods,
  },
  {
    id: 3,
    title: 'Samsung 65" QLED TV',
    category: "Displays",
    price: "€1299",
    rating: 4.7,
    reviews: 1203,
    image: tv,
  },
  {
    id: 4,
    title: "Logitech MX Master 3S",
    category: "Accessories",
    price: "€99",
    rating: 4.8,
    reviews: 3412,
    image: mouse,
  },
  {
    id: 5,
    title: "Anker 737 Power Bank",
    category: "Charging",
    price: "€89",
    rating: 4.6,
    reviews: 987,
    image: powerbank,
  },
  {
    id: 6,
    title: "iPad Air 5th Gen",
    category: "Tablets",
    price: "€749",
    rating: 4.9,
    reviews: 4201,
    image: ipad,
  },
  {
    id: 7,
    title: "Jabra Evolve2 85 Headset",
    category: "Audio",
    price: "€449",
    rating: 4.5,
    reviews: 672,
    image: headset,
  },
  {
    id: 8,
    title: "Razer DeathAdder V3",
    category: "Gaming",
    price: "€79",
    rating: 4.7,
    reviews: 1845,
    image: razer,
  },
];

export default function Marketplace() {
  return (
    <div className="storefront">

     

      {/* SEARCH */}
      <section className="search-section">
        <div className="brand">
          <div className="brand-icon">⚡</div>
          <h2>ElectroPro</h2>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search products..." />
        </div>

        <ShoppingCart className="cart-icon" />
      </section>

      {/* CATEGORIES */}
      <div className="categories">
        <button className="active">All</button>
        <button>Audio</button>
        <button>Tablets</button>
        <button>Accessories</button>
        <button>Gaming</button>
        <button>Displays</button>
        <button>Charging</button>
      </div>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span>SUMMER SALE 2026</span>

          <h1>
            Up to 30% off <br />
            premium electronics
          </h1>

          <button>Shop now →</button>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section">

        <div className="products-header">
          <h2>All Products <span>(8 items)</span></h2>

          <div className="sort">
            <SlidersHorizontal size={18} />
            <span>Sort: Featured</span>
          </div>
        </div>

        <div className="products-grid">

          {products.map((product) => (
            <div className="card" key={product.id}>

              <div className="card-image">
                <img src={product.image} alt={product.title} />

                <button className="wishlist">
                  <Heart size={18} />
                </button>
              </div>

              <div className="card-body">

                <span className="category">{product.category}</span>

                <h3>{product.title}</h3>

                <p className="rating">
                  ⭐ {product.rating} ({product.reviews})
                </p>

                <div className="card-footer">
                  <h4>{product.price}</h4>
                  <button>Add to cart</button>
                </div>

              </div>
            </div>
          ))}

        </div>

      </section>
    </div>
  );
}