import React from "react";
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

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/home">Home</Link>
        <Link to="/veg">Veg</Link>
        <Link to="/nonveg">Nonveg</Link>
        <Link to="/dessert">Dessert</Link>
        <Link to="/cooldrinks">CoolDrinks</Link>
        <Link to="/aboutus">About Us</Link>
        <Link to="/cart">Cart</Link>
         <Link to="/register">Register</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/dessert" element={<Dessert />} />
        <Route path="/cooldrinks" element={<CoolDrinks />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;