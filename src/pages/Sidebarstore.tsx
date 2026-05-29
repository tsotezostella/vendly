import { useState } from "react";

import "../styles/Sidebarstore.css";

import {
  ShoppingBag,
  ClipboardList,
  Users,
  Store,
  Settings,
  LogOut,
  LayoutDashboard,
  Package,
  DollarSign,
  ShoppingCart,
  TrendingUp,
} from "lucide-react";

import {
  useNavigate,
  Outlet,
} from "react-router-dom";

/* RECHARTS */

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

function Sidebarstore() {

  const navigate = useNavigate();

  /* ACTIVE TAB */

  const [activeTab, setActiveTab] =
    useState("dashboard");

  /* DASHBOARD STATS */

  const stats = [
    {
      title: "Total Products",
      value: "48",
      icon: <Package size={24} />,
    },

    {
      title: "Total Orders",
      value: "126",
      icon: <ShoppingCart size={24} />,
    },

    {
      title: "Revenue",
      value: "2.4M FCFA",
      icon: <DollarSign size={24} />,
    },

    {
      title: "Stores",
      value: "3",
      icon: <Store size={24} />,
    },
  ];

  /* ANALYTICS DATA */

  const salesData = [
    { month: "Jan", sales: 400000 },
    { month: "Feb", sales: 650000 },
    { month: "Mar", sales: 500000 },
    { month: "Apr", sales: 900000 },
    { month: "May", sales: 1200000 },
    { month: "Jun", sales: 1500000 },
  ];

  const ordersData = [
    { day: "Mon", orders: 12 },
    { day: "Tue", orders: 19 },
    { day: "Wed", orders: 8 },
    { day: "Thu", orders: 24 },
    { day: "Fri", orders: 30 },
    { day: "Sat", orders: 18 },
    { day: "Sun", orders: 10 },
  ];

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="sidebar-logo">

          <div className="logo-box">
            V
          </div>

          <h2>Vendly</h2>

        </div>

        {/* MENU */}

        <nav className="menu">

          {/* DASHBOARD */}

          <button
            className={
              activeTab === "dashboard"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("dashboard");
              navigate("/Sidebarstore");
            }}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>

          {/* PRODUCTS */}

          <button
            className={
              activeTab === "products"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("products");
              navigate("/Sidebarstore/shopowner");
            }}
          >
            <ShoppingBag size={20} />
            <span>Products</span>
          </button>

          {/* ORDERS */}

          <button
            className={
              activeTab === "orders"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("orders");
              navigate("/Sidebarstore/orders");
            }}
          >
            <ClipboardList size={20} />
            <span>Orders</span>
          </button>

          {/* CLIENTS */}

          <button
            className={
              activeTab === "clients"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("clients");
              navigate("/Sidebarstore/clients");
            }}
          >
            <Users size={20} />
            <span>Clients</span>
          </button>

          {/* STORES */}

          <button
            className={
              activeTab === "stores"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("stores");
              navigate("/Sidebarstore/stores");
            }}
          >
            <Store size={20} />
            <span>Stores</span>
          </button>

          {/* SETTINGS */}

          <button
            className={
              activeTab === "settings"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("settings");
              navigate("/Sidebarstore/settings");
            }}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>

        </nav>

        {/* FOOTER */}

        <div className="sidebar-footer">

          <button className="logout">

            <LogOut size={18} />

            <span>Logout</span>

          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="dashboard-content">

        {/* DASHBOARD */}

        {activeTab === "dashboard" && (

          <div className="dashboard-home">

            {/* HEADER */}

            <div className="dashboard-header">

              <div>

                <h1>
                  Welcome Back 👋
                </h1>

                <p>
                  Monitor your business activity
                  and store performance
                </p>

              </div>

              <div className="header-badge">

                <TrendingUp size={18} />

                <span>
                  +18% This Month
                </span>

              </div>

            </div>

            {/* STATS */}

            <div className="stats-grid">

              {stats.map((item, index) => (

                <div
                  className="stat-card"
                  key={index}
                >

                  <div className="stat-icon">
                    {item.icon}
                  </div>

                  <div>

                    <h2>
                      {item.value}
                    </h2>

                    <p>
                      {item.title}
                    </p>

                  </div>

                </div>

              ))}

            </div>

            {/* ANALYTICS */}

            <div className="analytics-grid">

              {/* SALES */}

              <div className="chart-card">

                <div className="chart-header">

                  <h2>Revenue Analytics</h2>

                  <p>
                    Monthly sales overview
                  </p>

                </div>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >

                  <LineChart data={salesData}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.08)"
                    />

                    <XAxis
                      dataKey="month"
                      stroke="#b8bfd8"
                    />

                    <YAxis
                      stroke="#b8bfd8"
                    />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#8b5cf6"
                      strokeWidth={4}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>

              {/* ORDERS */}

              <div className="chart-card">

                <div className="chart-header">

                  <h2>Weekly Orders</h2>

                  <p>
                    Orders placed this week
                  </p>

                </div>

                <ResponsiveContainer
                  width="100%"
                  height={300}
                >

                  <BarChart data={ordersData}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.08)"
                    />

                    <XAxis
                      dataKey="day"
                      stroke="#b8bfd8"
                    />

                    <YAxis
                      stroke="#b8bfd8"
                    />

                    <Tooltip />

                    <Bar
                      dataKey="orders"
                      fill="#8b5cf6"
                      radius={[10, 10, 0, 0]}
                    />

                  </BarChart>

                </ResponsiveContainer>

              </div>

            </div>

            {/* QUICK ACTIONS */}

            <div className="quick-section">

              <h2>
                Quick Actions
              </h2>

              <div className="quick-actions">

                <button
                  onClick={() => {
                    setActiveTab("products");
                    navigate("/Sidebarstore/shopowner");
                  }}
                >
                  Add Product
                </button>

                <button
                  onClick={() => {
                    setActiveTab("orders");
                    navigate("/Sidebarstore/orders");
                  }}
                >
                  View Orders
                </button>

                <button
                  onClick={() => {
                    setActiveTab("stores");
                    navigate("/Sidebarstore/stores");
                  }}
                >
                  Manage Stores
                </button>

              </div>

            </div>

          </div>
        )}

        {/* CHILD PAGES */}

        <Outlet />

      </main>

    </div>
  );
}

export default Sidebarstore;