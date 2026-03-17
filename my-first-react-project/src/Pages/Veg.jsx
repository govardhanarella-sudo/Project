import React, { useState } from "react";
import "./Veg.css";
import "./FoodCard.css";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/Cart/CartSlice";

function Veg() {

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

  const vegItems = [
    { id: 1, name: "Paneer Butter Masala", price: 180, rating: 4.5, img: "/paneer.jpg" },
    { id: 2, name: "Veg Biryani", price: 160, rating: 4.2, img: "/biryani.jpg" },
    { id: 3, name: "Masala Dosa", price: 80, rating: 4.0, img: "/dosa.jpg" },
    { id: 4, name: "Idli Sambar", price: 60, rating: 4.3, img: "/idli.jpg" },
    { id: 5, name: "Veg Burger", price: 120, rating: 4.1, img: "/burger.jpg" },
    { id: 6, name: "Fried Rice", price: 140, rating: 4.4, img: "/friedrice.jpg" },
    { id: 7, name: "Pav Bhaji", price: 100, rating: 4.0, img: "/pavbhaji.jpg" },
    { id: 8, name: "Chole Bhature", price: 150, rating: 4.2, img: "/chole.jpg" },
  ];

  const itemsPerPage = 4;

  const totalPages = Math.ceil(vegItems.length / itemsPerPage);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = vegItems.slice(firstIndex, lastIndex);

  return (

    <div className="veg-container">

      <h2 className="veg-title">Vegetarian Items</h2>

      {/* Toast */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-msg">
            ✅ {toast.message}
          </div>
        ))}
      </div>

      {/* Food Cards */}
      <div className="veg-list">

        {currentItems.map((item) => (

          <div className="veg-card" key={item.id}>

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

export default Veg;