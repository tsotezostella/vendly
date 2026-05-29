/* =========================
   AdminLayout.jsx
========================= */

import "../styles/AdminSidebar.css";
import "../styles/AdminDashboard.css";

import {
  FaChartPie,
  FaStore,
  FaUsers,
  FaCog,
  FaExclamationTriangle,
  FaClipboardList,
  FaSignOutAlt,
  FaBell,
  FaMoneyBillWave,
  FaChartLine,
  FaSyncAlt,
  FaFilter,
  FaDownload,
  FaBars,
} from "react-icons/fa";

import {
  useNavigate,
  Outlet,
} from "react-router-dom";

import { useState } from "react";

function AdminSidebar() {

  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState("dashboard");

  const merchants = [
    {
      name: "ElectroPro Store",
      owner: "David Chen",
      plan: "Pro",
      gmv: "€284k",
      orders: "1 842",
      status: "Active",
      since: "Feb 2025",
    },

    {
      name: "Urban Fashion Co.",
      owner: "Marie Dupont",
      plan: "Growth",
      gmv: "€156k",
      orders: "934",
      status: "Active",
      since: "Apr 2025",
    },

    {
      name: "GreenLeaf Market",
      owner: "Sam Okafor",
      plan: "Starter",
      gmv: "€42k",
      orders: "287",
      status: "Active",
      since: "Jul 2025",
    },
  ];

  return (
    <div className="admin-layout">

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside className="admin-sidebar">

        {/* LOGO */}

        <div className="admin-logo">

          <div className="logo-icon">
            A
          </div>

          <div>
            <h2>AdminPanel</h2>
            <p>Super Control</p>
          </div>

        </div>

        {/* MENU */}

        <nav className="admin-menu">

          {/* DASHBOARD */}

          <button
            className={
              activeTab === "dashboard"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("dashboard");
              navigate("/admin");
            }}
          >
            <FaChartPie />
            <span>Dashboard</span>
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
              navigate("/adminStores");
            }}
          >
            <FaStore />
            <span>Stores</span>
          </button>

          {/* MERCHANTS */}

          <button
            className={
              activeTab === "merchants"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("merchants");
              navigate("/admin/merchants");
            }}
          >
            <FaUsers />
            <span>Merchants</span>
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
              navigate("/admin/orders");
            }}
          >
            <FaClipboardList />
            <span>Orders</span>
          </button>

          {/* REPORTS */}

          <button
            className={
              activeTab === "reports"
                ? "active"
                : ""
            }
            onClick={() => {
              setActiveTab("reports");
              navigate("/admin/reports");
            }}
          >
            <FaExclamationTriangle />
            <span>Reports</span>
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
              navigate("/admin/settings");
            }}
          >
            <FaCog />
            <span>Settings</span>
          </button>

        </nav>

        {/* FOOTER */}

        <div className="admin-footer">

          <button className="logout-btn">

            <FaSignOutAlt />

            <span>Logout</span>

          </button>

        </div>

      </aside>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="admin-content">

        {/* =========================
            DEFAULT DASHBOARD
        ========================= */}

        {activeTab === "dashboard" && (

          <div className="dashboard">

            {/* NAVBAR */}

            <nav className="navbar">

              <div className="nav-left">

                <FaBars className="menu-icon" />

                <div>
                  <h2>Super Admin</h2>
                  <p>Manage your platform</p>
                </div>

              </div>

              <div className="nav-right">

                <div className="notification">

                  <FaBell />

                  <span></span>

                </div>

                <div className="avatar">
                  SA
                </div>

              </div>

            </nav>

            {/* HEADER */}

            <div className="page-header">

              <div>

                <h1>Platform Overview</h1>

                <p>
                  Wednesday, 21 May 2026 —
                  All systems monitored
                </p>

              </div>

            </div>

            {/* STATS */}

            <div className="stats-grid">

              <div className="stat-card">

                <div className="icon purple">
                  <FaStore />
                </div>

                <h4>Total Merchants</h4>

                <h2>2,847</h2>

                <p>+34 this week</p>

              </div>

              <div className="stat-card">

                <div className="icon green">
                  <FaMoneyBillWave />
                </div>

                <h4>Platform GMV</h4>

                <h2>€84.2M</h2>

                <p>+€2.1M this week</p>

              </div>

              <div className="stat-card">

                <div className="icon blue">
                  <FaChartLine />
                </div>

                <h4>Active Stores</h4>

                <h2>2,681</h2>

                <p>94.2% of total</p>

              </div>

              <div className="stat-card">

                <div className="icon red">
                  <FaExclamationTriangle />
                </div>

                <h4>Open Tickets</h4>

                <h2>23</h2>

                <p>4 critical</p>

              </div>

            </div>

            {/* CONTENT */}

            <div className="content-grid">

              {/* TABLE */}

              <div className="table-card">

                <div className="table-header">

                  <h3>Merchants</h3>

                  <div className="table-actions">

                    <button>

                      <FaFilter />

                      Filter

                    </button>

                    <button>

                      <FaDownload />

                      Export

                    </button>

                  </div>

                </div>

                <table>

                  <thead>

                    <tr>

                      <th>MERCHANT</th>

                      <th>PLAN</th>

                      <th>GMV</th>

                      <th>ORDERS</th>

                      <th>STATUS</th>

                      <th>SINCE</th>

                    </tr>

                  </thead>

                  <tbody>

                    {merchants.map(
                      (merchant, index) => (

                      <tr key={index}>

                        <td>

                          <div className="merchant-info">

                            <strong>
                              {merchant.name}
                            </strong>

                            <span>
                              {merchant.owner}
                            </span>

                          </div>

                        </td>

                        <td>

                          <span
                            className={`badge ${merchant.plan.toLowerCase()}`}
                          >
                            {merchant.plan}
                          </span>

                        </td>

                        <td>{merchant.gmv}</td>

                        <td>{merchant.orders}</td>

                        <td>

                          <span
                            className={`status ${merchant.status.toLowerCase()}`}
                          >
                            {merchant.status}
                          </span>

                        </td>

                        <td>{merchant.since}</td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

              {/* HEALTH */}

              <div className="health-card">

                <h3>System Health</h3>

                <div className="health-item">

                  <div>

                    <h4>API Gateway</h4>

                    <p>18ms avg</p>

                  </div>

                  <span className="health-status operational">
                    ● Operational
                  </span>

                </div>

                <div className="health-item">

                  <div>

                    <h4>Payment Processor</h4>

                    <p>124ms avg</p>

                  </div>

                  <span className="health-status operational">
                    ● Operational
                  </span>

                </div>

                <div className="health-item">

                  <div>

                    <h4>Inventory Sync</h4>

                    <p>380ms avg</p>

                  </div>

                  <span className="health-status degraded">
                    ● Degraded
                  </span>

                </div>

                <button className="refresh-btn">

                  <FaSyncAlt />

                  Refresh Status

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

export default AdminSidebar;