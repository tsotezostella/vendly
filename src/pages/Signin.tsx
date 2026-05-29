import React, { useState } from "react";
import { Eye, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Signin.css";

const Signin = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [role, setRole] = useState("Customer");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const roles = ["Customer", "Shopowner", "Admin"];

  return (
    <div className="auth-overlay">

      <div className="auth-modal">

        {/* CLOSE BUTTON */}
        <button
          className="close-btn"
          onClick={() => navigate("/")}
        >
          <X size={24} />
        </button>

        {/* TABS */}
        <div className="tabs">

          <button
            onClick={() => setActiveTab("Signin")}
            className={`tab-btn ${
              activeTab === "login" ? "active-tab" : ""
            }`}
          >
            Log In
          </button>

          <button
            onClick={() => navigate("/signup")}
            className={`tab-btn ${
              activeTab === "signup" ? "active-tab" : ""
            }`}
          >
            Sign Up
          </button>

        </div>

        {/* FORM */}
        <div className="form-container">

          {/* EMAIL */}
          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="your@email.com"
            />

          </div>

          {/* PASSWORD */}
          <div className="input-group">

            <label>Password</label>

            <div className="password-box">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="........"
              />

              <button
                className="eye-btn"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                <Eye size={20} />
              </button>

            </div>

          </div>

          {/* ROLE */}
          <div className="input-group">

            <label>I am a...</label>

            <div className="roles">

              {roles.map((item) => (
                <button
                  key={item}
                  onClick={() => setRole(item)}
                  className={`role-btn ${
                    role === item ? "active-role" : ""
                  }`}
                >
                  {item}
                </button>
              ))}

            </div>

          </div>

          {/* LOGIN BUTTON */}
          <button
            className="create-btn"
            onClick={() => {
              if (role === "Customer") {
                navigate("/customer");
              } else if (role === "Shopowner") {
                navigate("/sidebarstore");
              } else {
                navigate("/admin");
              }
            }}
          >
            Log In
          </button>

          {/* FORGOT PASSWORD */}
          <div className="forgot-password">
            <button>Forgot password?</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Signin;