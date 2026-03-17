import React, { useState } from "react";
import "./NonVeg.css";
import "./FoodCard.css";
import { addToCart } from "../features/Cart/CartSlice";
import { useDispatch } from "react-redux";

function NonVeg() {

  const dispatch = useDispatch();
  const [toasts, setToasts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const showToast = (itemName) => {

    const id = Date.now();

    setToasts((prev) => [
      ...prev,
      { id, message: `${itemName} added to cart` }
    ]);

    setTimeout(() => {
      setToasts((prev) =>
        prev.filter((toast) => toast.id !== id)
      );
    }, 2000);

  };

  const nonVegItems = [
    { id: 1, name: "Chicken Biryani", price: 220, rating: 4.5, img: "/Chicken Biryani.jpg" },
    { id: 2, name: "Butter Chicken", price: 240, rating: 4.7, img: "/Butter Chicken.jpg" },
    { id: 3, name: "Mutton Curry", price: 280, rating: 4.6, img: "/Mutton Curry.jpg" },
    { id: 4, name: "Chicken 65", price: 180, rating: 4.3, img: "/Chicken 65.jpg" },
    { id: 5, name: "Fish Fry", price: 200, rating: 4.4, img: "/Fish Fry.jpg" },
    { id: 6, name: "Egg Fried Rice", price: 160, rating: 4.2, img: "/Egg Fried Rice.jpg" },
    { id: 7, name: "Tandoori Chicken", price: 260, rating: 4.5, img: "/Tandoori Chicken.jpg" },
    { id: 8, name: "Chicken Pizza", price: 230, rating: 4.1, img: "/Chicken Pizza.jpg" },
  ];

  const itemsPerPage = 4;

  const totalPages = Math.ceil(nonVegItems.length / itemsPerPage);

  const lastIndex = currentPage * itemsPerPage;

  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = nonVegItems.slice(firstIndex, lastIndex);

  return (

    <div className="nonveg-container">

      <h2 className="nonveg-title">Non-Vegetarian Items</h2>

      {/* Toast Messages */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-msg">
            ✅ {toast.message}
          </div>
        ))}
      </div>

      {/* Food Cards */}
      <div className="nonveg-list">

        {currentItems.map((item) => (

          <div className="nonveg-card" key={item.id}>

            <img src={item.img} alt={item.name} />

            <h3>{item.name}</h3>

            <p className="rating">⭐ {item.rating}</p>

            <p>₹{item.price}</p>

            <button
              className="add-btn"
              onClick={() => {
                dispatch(addToCart(item));
                showToast(item.name);
              }}
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

      
      <div className="pagination">

        {Array.from({ length: totalPages }, (_, index) => (

          <button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
             style={{
              backgroundColor:"white",
              color:"#000000",
              margin: "10px",
              padding: "8px 14px",
              borderRadius: "6px",            
            }}
          >
            {index + 1}
          </button>

        ))}

      </div>

    </div>

  );
}

export default NonVeg;