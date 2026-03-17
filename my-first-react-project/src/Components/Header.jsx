import React, { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import "./Header.css";

function Header() {

  const cartItems = useSelector((state) => state.cart.items);

  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [toast, setToast] = useState("");   // ✅ toast state

  const navigate = useNavigate();
  const profileRef = useRef();

  // Food database for search
  const foods = [
    { name: "Paneer Butter Masala", page: "/veg" },
    { name: "Veg Biryani", page: "/veg" },
    { name: "Masala Dosa", page: "/veg" },

    { name: "Chicken Biryani", page: "/nonveg" },
    { name: "Butter Chicken", page: "/nonveg" },
    { name: "Mutton Curry", page: "/nonveg" },

    { name: "Milk", page: "/milkproducts" },
    { name: "Curd", page: "/milkproducts" },
    { name: "Paneer", page: "/milkproducts" }
  ];

  // ✅ Toast function
  const showToast = (message) => {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 2000);
  };

  const handleSearch = (e) => {

    if (e.key === "Enter") {

      const result = foods.find((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );

      if (result) {
        navigate(result.page);
      } else {
        showToast("❌ Item not present");   
      }

      setSearch("");
    }
  };

  const checkLogin = () => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    setUser(loggedUser);
  };

  useEffect(() => {
    checkLogin();
    window.addEventListener("loginSuccess", checkLogin);

    return () => {
      window.removeEventListener("loginSuccess", checkLogin);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedUser");
    setUser(null);
    navigate("/home");
  };

  return (
    <header className="header">

      {/* ✅ TOP TOAST */}
      {toast && (
        <div className="toast-top">
          {toast}
        </div>
      )}

      <div className="header-top">

        <h1 className="logo">𝕲𝖔𝖛𝖆𝖗𝖉𝖍𝖆𝖓’𝖘 𝕶𝖎𝖙𝖈𝖍𝖊𝖓 🍽️</h1>

        <div className="search-container">

          <input
            type="text"
            placeholder="Search food..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />

          <span className="search-icon">🔎</span>

        </div>

        {!user ? (

          <div className="auth-buttons">
            <NavLink to="/register" className="nav-btn">Register</NavLink>
            <NavLink to="/login" className="nav-btn">Login</NavLink>
          </div>

        ) : (

          <div className="profile-container" ref={profileRef}>

            <div
              className="profile-icon"
              onClick={() => setShowProfile(!showProfile)}
            >
              👤
            </div>

            {showProfile && (

              <div className="profile-dropdown">

                <p><b>Name:</b> {user.name}</p>
                <p><b>Email:</b> {user.email}</p>

                <button onClick={logout}>Logout</button>

              </div>

            )}

          </div>

        )}

      </div>

      <nav className="nav">

        <NavLink to="/home" className="nav-btn">Home</NavLink>
        <NavLink to="/veg" className="nav-btn">Veg</NavLink>
        <NavLink to="/nonveg" className="nav-btn">Non-Veg</NavLink>
        <NavLink to="/milkproducts" className="nav-btn">Milk</NavLink>

        <NavLink to="/cart" className="nav-btn cart-btn">
        
          Cart
          {cartItems.length > 0 && (
            <span className="cart-badge">{cartItems.length}</span>
          )}
        </NavLink>
        <NavLink to="/.Order" className="nav-btn">Order</NavLink>
        <NavLink to="/Addition" className="nav-btn">Addition</NavLink>

      </nav>

    </header>
  );
}

export default Header;