import React, { useState } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../styles/Signup.css";

const Signup = () => {
  const [role, setRole] = useState("Customer");
  const [activeTab, setActiveTab] = useState("signup");

  const navigate = useNavigate();

  const inputFields = [
    {
      label: "Full Name",
      placeholder: "John Doe",
      type: "text",
    },

    {
      label: "Email Address",
      placeholder: "your@email.com",
      type: "email",
    },

    {
      label: "Phone Number",
      placeholder: "+237 6XX XXX XXX",
      type: "tel",
    },

    {
      label: "Password",
      placeholder: "••••••••",
      type: "password",
    },

    {
      label: "Confirm Password",
      placeholder: "••••••••",
      type: "password",
    },
  ];

  return (
    <div className="signup-overlay">

      <div className="signup-modal">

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
            onClick={() => navigate("/Signin")}
            className={`tab-btn ${
              activeTab === "login" ? "active-tab" : ""
            }`}
          >
            Log In
          </button>

          <button
            onClick={() => setActiveTab("signup")}
            className={`tab-btn ${
              activeTab === "signup" ? "active-tab" : ""
            }`}
          >
            Sign Up
          </button>

        </div>

        {/* FORM */}
        <div className="form-container">

          {inputFields.map((field, index) => (
            <div key={index} className="input-group">

              <label>{field.label}</label>

              <input
                type={field.type}
                placeholder={field.placeholder}
              />

            </div>
          ))}

          {/* ROLE */}
          <div className="input-group">

            <label>I am a...</label>

            <div className="roles">

              <button
                onClick={() => setRole("Customer")}
                className={`role-btn ${
                  role === "Customer"
                    ? "active-role"
                    : ""
                }`}
              >
                Customer
              </button>

              <button
                onClick={() => setRole("Artisan")}
                className={`role-btn ${
                  role === "Artisan"
                    ? "active-role"
                    : ""
                }`}
              >
                Artisan
              </button>

            </div>

          </div>

          {/* TERMS */}
          <div className="terms">

            <input type="checkbox" id="terms" />

            <label htmlFor="terms">
              I agree to the{" "}
              <span>Terms & Conditions</span>
            </label>

          </div>

          {/* BUTTON */}
          <button
            className="create-btn"
            onClick={() => {
              if (role === "Customer") {
                navigate("/customer");
              } else {
                navigate("/artisan");
              }
            }}
          >
            Create Account
          </button>

        </div>
      </div>
    </div>
  );
};

export default Signup;