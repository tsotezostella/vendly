import React, { useState } from "react";
import {
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Globe,
  Image,
} from "lucide-react";

import "../styles/ShopRegistration.css";

function ShopRegistration() {

  const [formData, setFormData] = useState({
    shopName: "",
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    website: "",
    description: "",
    category: "",
    paymentMethod: "",
    accountNumber: "",
    deliveryOption: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("🎉 Shop Registered Successfully!");
  };

  return (
    <div className="shop-page">

      <div className="shop-overlay"></div>

      <div className="shop-container">

        {/* LEFT SIDE */}
        <div className="shop-left">

          <div className="brand">
            <div className="brand-logo">V</div>
            <h1>Vendly</h1>
          </div>

          <h2>Create Your Shop</h2>

          <p>
            Join the futuristic commerce platform and
            start selling your products online with
            secure payments and delivery services.
          </p>

          <div className="features">

            <div className="feature-card">
              <Store size={22} />
              <span>Online Storefront</span>
            </div>

            <div className="feature-card">
              <CreditCard size={22} />
              <span>Secure Payments</span>
            </div>

            <div className="feature-card">
              <Image size={22} />
              <span>Product Uploads</span>
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="shop-card">

          <h1>Shop Registration</h1>

          <form onSubmit={handleSubmit}>

            {/* ROW 1 */}
            <div className="row-fields">

              <div className="input-group">

                <label>Shop Name</label>

                <div className="input-box">
                  <Store size={18} />

                  <input
                    type="text"
                    name="shopName"
                    placeholder="Enter shop name"
                    value={formData.shopName}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="input-group">

                <label>Owner Name</label>

                <div className="input-box">
                  <User size={18} />

                  <input
                    type="text"
                    name="ownerName"
                    placeholder="Enter owner name"
                    value={formData.ownerName}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

            </div>

            {/* ROW 2 */}
            <div className="row-fields">

              <div className="input-group">

                <label>Email Address</label>

                <div className="input-box">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="input-group">

                <label>Phone Number</label>

                <div className="input-box">
                  <Phone size={18} />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+237 6XX XXX XXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

            </div>

            {/* ROW 3 */}
            <div className="row-fields">

              <div className="input-group">

                <label>Shop Address</label>

                <div className="input-box">
                  <MapPin size={18} />

                  <input
                    type="text"
                    name="address"
                    placeholder="Enter shop address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>

              </div>

              <div className="input-group">

                <label>Website</label>

                <div className="input-box">
                  <Globe size={18} />

                  <input
                    type="text"
                    name="website"
                    placeholder="www.mystore.com"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

              </div>

            </div>

            {/* ROW 4 */}
            <div className="row-fields">

              <div className="input-group">

                <label>Shop Category</label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select category
                  </option>

                  <option value="Fashion">
                    Fashion
                  </option>

                  <option value="Food">
                    Food
                  </option>

                  <option value="Electronics">
                    Electronics
                  </option>

                  <option value="Craft">
                    Craft
                  </option>

                  <option value="Furniture">
                    Furniture
                  </option>

                  <option value="Restaurant">
                    Restaurant
                  </option>

                  <option value="Bakery">
                    Bakery
                  </option>

                </select>

              </div>

              <div className="input-group">

                <label>Payment Method</label>

                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  required
                >
                  <option value="">
                    Select payment method
                  </option>

                  <option value="MTN MoMo">
                    MTN MoMo
                  </option>

                  <option value="Orange Money">
                    Orange Money
                  </option>

                  <option value="Visa">
                    Visa Card
                  </option>

                  <option value="MasterCard">
                    MasterCard
                  </option>

                </select>

              </div>

            </div>

            {/* DESCRIPTION */}
            <div className="input-group">

              <label>Shop Description</label>

              <textarea
                name="description"
                placeholder="Describe your shop..."
                value={formData.description}
                onChange={handleChange}
                rows="5"
              ></textarea>

            </div>

            {/* FILE */}
            <div className="input-group">

              <label>Upload Shop Logo</label>

              <input
                type="file"
                className="file-input"
              />

            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="submit-btn"
            >
              Create Shop
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default ShopRegistration;