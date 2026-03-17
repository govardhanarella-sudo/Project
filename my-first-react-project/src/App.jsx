import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Veg from "./Pages/Veg";
import NonVeg from "./Pages/NonVeg";
import MilkProducts from "./Pages/MilkProducts";
import Cart from "./Components/Cart";
import Order from "./Components/Order";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Addition from "./Components/Addtion";
function App() {
  return (
    <Router>
      <Header />   {/* Sticky header */}
      <Routes>
        <Route path="/Register" element={<Register />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/milkproducts" element={<MilkProducts />} />
        <Route path="/Cart" element={<Cart />} />
        <Route path="/Order" element={<Order />} />
        <Route path="/Addition" element={<Addition />} />
      </Routes>
      {/* <Footer /> */}
    </Router>
  );
}

export default App;