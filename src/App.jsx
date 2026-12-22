import React, { useState } from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Dessert from "./Dessert";
import AboutUs from "./AboutUs";
import Register from "./Register";
import Cart from "./Cart";
import CoolDrinks from "./CoolDrinks";
import "./App.css";
import Login from "./Login";

// This component sets up the site's navigation and page routes.
function App() {
  // Keep the logged-in user in React state so the navbar updates immediately.
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("loggedInUser"))
  );

  // Clear the saved login and update the navbar without reloading the page.
  const logoutLogics = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  return (
    <BrowserRouter>
      {/* These links let the user move between the site's pages. */}
      <nav className="navbar">
        <Link to="/home">Home</Link>
        <Link to="/veg">Veg</Link>
        <Link to="/nonveg">Nonveg</Link>
        <Link to="/dessert">Dessert</Link>
        <Link to="/cooldrinks">CoolDrinks</Link>
        <Link to="/aboutus">About Us</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/register">Register</Link>

        {/* Show the email name and logout button when logged in; otherwise show Login. */}
        {user ? (
          <>
            <span className="welcome-user"><b>
  Welcome {user.email.split("@")[0]}</b>
</span>
            <button className="logout-button" onClick={logoutLogics}>
 <b> Logout </b>
</button>
          </>
        ) : (
          <Link to="/login" className="nav-link">
            <span>Login</span>
          </Link>
        )}
      </nav>
      

      {/* Match each URL path to the page component it should display. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/dessert" element={<Dessert />} />
        <Route path="/cooldrinks" element={<CoolDrinks />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;