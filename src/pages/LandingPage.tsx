import { useNavigate } from "react-router-dom";
import "../styles/LandingPages.css";
import {
  FaChartBar,
  FaGlobe,
  FaShieldAlt,
  FaRocket,
  FaStore,
  FaCreditCard,
} from "react-icons/fa";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">

      {/* 
          NAVBAR
       */}

      <nav className="navbar">

        <div className="logo">
          <div className="logo-box">V</div>
          <h2>Vendly</h2>
        </div>

        <div className="nav-links">
          <a href="/">Features</a>
          <a href="/">Pricing</a>
          <a href="/">Merchants</a>
          <a href="/">Docs</a>
        </div>

        <div className="nav-buttons">
          <button
            className="signin-btn"
            onClick={() => navigate('/Signin')}
          >
            Sign in
          </button>

          <button
            className="signup-btn"
            onClick={() => navigate('/shopregistration')}
          >
            Get started free
          </button>
        </div>

      </nav>

      {/* 
          HERO SECTION
       */}

      <section className="hero">

        <div className="hero-content">

          <div className="hero-badge">
            🚀 Now with AI-powered product recommendations
          </div>

          <h1>
            The e-commerce <br />
            platform <br />
            <span>built for serious growth</span>
          </h1>

          <p>
            Launch your store in minutes.
            Scale to millions in revenue.
            Vendly gives merchants enterprise-grade
            tools without the enterprise price tag.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate('/marketplace')}
            >
              Start free — no credit card →
            </button>

            

          </div>

          {/* STATS */}

          <div className="stats">

            <div className="stat-item">
              <h2>2,800+</h2>
              <p>Active merchants</p>
            </div>

            <div className="stat-item">
              <h2>€84M+</h2>
              <p>GMV processed</p>
            </div>

            <div className="stat-item">
              <h2>4.9/5</h2>
              <p>Merchant rating</p>
            </div>

          </div>

        </div>

      </section>

      {/* 
          FEATURES SECTION
       */}

      <section className="features">

        <p className="section-subtitle">
          PLATFORM FEATURES
        </p>

        <h2 className="section-title">
          Everything you need to win
        </h2>

        <p className="section-text">
          From first sale to IPO,
          Vendly scales with your ambition.
        </p>

        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              <FaStore />
            </div>

            <h3>Multi-store Management</h3>

            <p>
              Launch and manage multiple storefronts
              from a single dashboard.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaChartBar />
            </div>

            <h3>Advanced Analytics</h3>

            <p>
              Real-time sales data, customer insights,
              and revenue forecasting.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaCreditCard />
            </div>

            <h3>Flexible Payments</h3>

            <p>
              Accept multiple payment methods
              worldwide including Mobile Money.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaRocket />
            </div>

            <h3>Blazing Performance</h3>

            <p>
              Fast loading pages with optimized
              cloud infrastructure.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaShieldAlt />
            </div>

            <h3>Enterprise Security</h3>

            <p>
              PCI DSS Level 1 compliant with
              secure encrypted transactions.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              <FaGlobe />
            </div>

            <h3>Global Commerce</h3>

            <p>
              Sell in multiple currencies with
              localization and international logistics.
            </p>

          </div>

        </div>

      </section>

      {/* 
          PRICING SECTION
       */}

      <section className="pricing">

        <p className="section-subtitle">
          PRICING
        </p>

        <h2 className="section-title">
          Simple, transparent pricing
        </h2>

        <p className="section-text">
          Start free. Pay as you grow.
          No surprises.
        </p>

        <div className="pricing-grid">

          {/* STARTER */}

          <div className="pricing-card">

            <h3 className="plan-name">
              Starter
            </h3>

            <div className="price">
              €29 <span>/mo</span>
            </div>

            <p className="plan-text">
              For new merchants testing the waters.
            </p>

            <button className="plan-btn">
              Start free trial
            </button>

            <ul className="plan-features">
              <li>✔ 1 storefront</li>
              <li>✔ Up to 500 products</li>
              <li>✔ 2% transaction fee</li>
              <li>✔ Basic analytics</li>
              <li>✔ Email support</li>
            </ul>

          </div>

          {/* GROWTH */}

          <div className="pricing-card active">

            <div className="popular-badge">
              Most Popular
            </div>

            <h3 className="plan-name">
              Growth
            </h3>

            <div className="price">
              €79 <span>/mo</span>
            </div>

            <p className="plan-text">
              For scaling merchants driving real volume.
            </p>

            <button className="plan-btn">
              Start free trial
            </button>

            <ul className="plan-features">
              <li>✔ 3 storefronts</li>
              <li>✔ Up to 10,000 products</li>
              <li>✔ 0.8% transaction fee</li>
              <li>✔ Advanced analytics</li>
              <li>✔ Priority support</li>
              <li>✔ Custom domain</li>
            </ul>

          </div>

          {/* PRO */}

          <div className="pricing-card">

            <h3 className="plan-name">
              Pro
            </h3>

            <div className="price">
              €199 <span>/mo</span>
            </div>

            <p className="plan-text">
              For high-volume merchants and enterprises.
            </p>

            <button className="plan-btn">
              Contact sales
            </button>

            <ul className="plan-features">
              <li>✔ Unlimited storefronts</li>
              <li>✔ Unlimited products</li>
              <li>✔ AI-powered insights</li>
              <li>✔ Dedicated manager</li>
              <li>✔ API access</li>
              <li>✔ White-label option</li>
            </ul>

          </div>

        </div>

      </section>

      {/* 
          CTA SECTION
      */}

      <section className="cta">

        <h2>
          Ready to launch your store?
        </h2>

        <p>
          Join 2,800+ merchants already growing with Vendly.
        </p>

        <button
          className="primary-btn"
          onClick={() => navigate('/ShopRegistration')}
        >
          Create your free store →
        </button>

      </section>

      {/*
          FOOTER
       */}

      <footer className="footer">

        <div className="logo">
          <div className="logo-box">V</div>
          <h2>Vendly</h2>
        </div>

        <div className="footer-links">
          <a href="/">Privacy</a>
          <a href="/">Terms</a>
          <a href="/">Security</a>
          <a href="/">Status</a>
        </div>

      </footer>

    </div>
  );
}

export default LandingPage;

