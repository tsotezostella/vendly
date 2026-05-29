import "../styles/Settings.css";
import {
  User,
  Lock,
  Bell,
  Store,
  Globe,
  Save,
} from "lucide-react";

function Settings() {
  return (
    <div className="settings-page">

      {/* HEADER */}

      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account preferences</p>
      </div>

      {/* SETTINGS CARDS */}

      <div className="settings-grid">

        {/* PROFILE */}

        <div className="settings-card">

          <div className="card-title">
            <User size={20} />
            <h2>Profile Settings</h2>
          </div>

          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Your name"
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="your@email.com"
            />
          </div>

        </div>

        {/* PASSWORD */}

        <div className="settings-card">

          <div className="card-title">
            <Lock size={20} />
            <h2>Security</h2>
          </div>

          <div className="input-group">
            <label>Current Password</label>
            <input
              type="password"
              placeholder="********"
            />
          </div>

          <div className="input-group">
            <label>New Password</label>
            <input
              type="password"
              placeholder="********"
            />
          </div>

        </div>

        {/* STORE */}

        <div className="settings-card">

          <div className="card-title">
            <Store size={20} />
            <h2>Store Settings</h2>
          </div>

          <div className="input-group">
            <label>Store Name</label>
            <input
              type="text"
              placeholder="Vendly Shop"
            />
          </div>

          <div className="input-group">
            <label>Store Currency</label>

            <select>
              <option>FCFA</option>
              <option>USD</option>
              <option>EUR</option>
            </select>

          </div>

        </div>

        {/* NOTIFICATIONS */}

        <div className="settings-card">

          <div className="card-title">
            <Bell size={20} />
            <h2>Notifications</h2>
          </div>

          <div className="toggle-row">
            <span>Email Notifications</span>
            <input type="checkbox" />
          </div>

          <div className="toggle-row">
            <span>Order Alerts</span>
            <input type="checkbox" />
          </div>

          <div className="toggle-row">
            <span>Marketing Emails</span>
            <input type="checkbox" />
          </div>

        </div>

      </div>

      {/* SAVE BUTTON */}

      <button className="save-btn">
        <Save size={18} />
        Save Changes
      </button>

    </div>
  );
}

export default Settings;