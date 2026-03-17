import React from "react";
import { NavLink } from "react-router-dom";
import "./Home.css";

function Home() {
  const categories = [
    { id: 1, name: "Veg Specials", path: "/veg", img: "/Veg.jpg" },
    { id: 2, name: "Non-Veg Specials", path: "/nonveg", img: "/NonVeg.jpg" },
    { id: 3, name: "Milk Products", path: "/milkproducts", img: "/milk.jpg" },
    
  ];

  return (
    <div className="home-container">
      <div className="hero">
        <h1>Welcome to Govardhan’s Kitchen</h1>
        <p>Delicious food delivered fresh to your door 🍴</p>
      </div>

      <h2 className="section-title">Choose Your Taste</h2>
      <div className="category-grid-wrapper">
        <div className="category-grid">
          {categories.map((cat) => (
            <div className="category-card" key={cat.id}>
              <img src={cat.img} alt={cat.name} />
              <h3>{cat.name}</h3>
              <NavLink to={cat.path} className="card-btn">View Items</NavLink>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
