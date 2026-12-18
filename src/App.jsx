import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useSelector } from "react-redux";

import AboutUs from "./AboutUs";
import Home from "./Home";
import Nonveg from "./Nonveg.jsx";
import Veg from "./Veg";
import Cart from "./Cart";
import Dessert from "./Dessert";
import "./App.css";
import CoolDrinks from "./CoolDrinks.jsx";

function App() {
  const cartItems = useSelector((state) => state.cart);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <BrowserRouter>
      <div className="aurelia-app">

        {/* NAVIGATION BAR */}
        <nav className="aurelia-navbar">

          <NavLink to="/home" className="aurelia-logo">
            AURELIA
            <span>THE ART OF DINING</span>
          </NavLink>

          <div className="aurelia-nav-links">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/veg">Vegetarian</NavLink>
            <NavLink to="/nonveg">Non-Veg</NavLink>
            <NavLink to="/dessert">Desserts</NavLink>
             <NavLink to="/cooldrinks">CoolDrinks</NavLink>
            <NavLink to="/aboutus">About Us</NavLink>
            <NavLink to="/cart">Cart ({totalItems})
           
            </NavLink>
          </div>

        </nav>

        {/* PAGE ROUTES */}
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/home" replace />}
          />

          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/dessert" element={<Dessert />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/cooldrinks" element={<CoolDrinks/>} />

          <Route path="/aboutus" element={<AboutUs />} />

         
<Route path="/cart" element={<Cart />} />

          <Route
            path="*"
            element={<Navigate to="/home" replace />}
          />
        </Routes>

        {/* TOAST NOTIFICATIONS */}
        <ToastContainer position="bottom-center" autoClose={2000} />

      </div>
    </BrowserRouter>
  );
}

export default App;