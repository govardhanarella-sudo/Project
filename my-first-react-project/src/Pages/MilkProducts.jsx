import React, { useState } from "react";
import "./MilkProducts.css";
import "./FoodCard.css";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/Cart/CartSlice";

function MilkProducts() {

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

  const milkItems = [
    { id: 1, name: "Fresh Milk", price: 50, rating: 4.5, img: "/milk.jpg"},
    { id: 2, name: "Curd", price: 40, rating: 4.3, img: "/curd.jpg" },
    { id: 3, name: "Butter", price: 120, rating: 4.6, img: "/butter.jpg" },
    { id: 4, name: "Cheese", price: 150, rating: 4.4, img: "/cheese.jpg" },
    { id: 5, name: "Paneer", price: 180, rating: 4.7, img: "/normal paneer.webp" },
    { id: 6, name: "Ghee", price: 500, rating: 4.8, img: "/ghee.jpg" },
    { id: 7, name: "Buttermilk", price: 30, rating: 4.1, img: "/butter milk.jpg" },
    { id: 8, name: "Palakova", price: 350, rating: 4.6, img: "/palakova.jpg" },
  ];

  const itemsPerPage = 4;

  const totalPages = Math.ceil(milkItems.length / itemsPerPage);

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = milkItems.slice(firstIndex, lastIndex);

  return (

    <div className="milk-container">

      <h2 className="milk-title">Milk Products</h2>

      {/* Toast */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast-msg">
            ✅ {toast.message}
          </div>
        ))}
      </div>

      {/* Product Cards */}
      <div className="milk-list">

        {currentItems.map((item) => (

          <div className="milk-card" key={item.id}>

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

      {/* Pagination */}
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

export default MilkProducts;