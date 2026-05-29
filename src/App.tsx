import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import ShopRegistration from "./pages/ShopRegistration";
import MarketPlace from "./pages/MarketPlace";

import Sidebarstore from "./pages/Sidebarstore";

import Shopowner from "./pages/Shopowner";
import Orders from "./pages/Orders";
import Stores from "./pages/Stores";
import Settings from "./pages/Settings";
import Clients from "./pages/Clients";
import Admin from "./pages/Admin";
import AdminSidebar from "./pages/AdminSidebar";
import AdminStores from "./pages/AdminStores";
function App() {
  return (
    <Routes>

      {/* PUBLIC PAGES */}

      <Route path="/" element={<LandingPage />} />

      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
        <Route path="/adminSidebar" element={<AdminSidebar />} />
        <Route path="/adminStores" element={<AdminStores />} />
      <Route
        path="/ShopRegistration"
        element={<ShopRegistration />}
      />

      <Route path="/MarketPlace" element={<MarketPlace />}/>

      {/* DASHBOARD */}

      <Route
        path="/Sidebarstore"
        element={<Sidebarstore />}
      >

        {/* CHILDREN */}

        <Route
          path="shopowner"
          element={<Shopowner />}
        />

        <Route
          path="orders"
          element={<Orders />}
        />

        <Route
          path="stores"
          element={<Stores />}
        />

        <Route
          path="settings"
          element={<Settings />}
        />

        <Route
          path="clients"
          element={<Clients />}
        />

      </Route>

      <Route
        path="/admin"
        element={<Admin />}
      />
    </Routes>
    
    
  );
}

export default App;