// src/Pages/Cart.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
  setButtonDiscount,
  setCouponDiscount
} from "../features/Cart/CartSlice";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const cartItems = useSelector(state => state.cart.items);
  const buttonDiscount = useSelector(state => state.cart.buttonDiscount);
  const couponDiscount = useSelector(state => state.cart.couponDiscount);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  

  const [coupon, setCoupon] = useState("");
  const [message, setMessage] = useState("");

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const buttonDiscountAmount = (totalPrice * buttonDiscount) / 100;
  const couponDiscountAmount = (totalPrice * couponDiscount) / 100;
  const finalPrice = totalPrice - buttonDiscountAmount - couponDiscountAmount;

  const applyCoupon = () => {
    const code = coupon.toUpperCase();
    if (code === "SAVE10") {
      dispatch(setCouponDiscount(10));
      setMessage("🎉 10% Coupon Applied");
    } else if (code === "SAVE20") {
      dispatch(setCouponDiscount(20));
      setMessage("🎉 20% Coupon Applied");
    } else if (code === "SAVE30") {
      dispatch(setCouponDiscount(30));
      setMessage("🎉 30% Coupon Applied");
    } else {
      dispatch(setCouponDiscount(0));
      setMessage("❌ Invalid Coupon Code");
    }
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your Cart is Empty 🛒</p>
      ) : (
        <div className="cart-layout">
          {/* Products */}
          <div className="cart-products">
            {cartItems.map((item, index) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-details">
                  <h4>{item.name}</h4>
                  <p>Price: ₹{item.price}</p>
                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decreaseQuantity(index))}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(increaseQuantity(index))}>+</button>
                  </div>
                  <p className="subtotal">Subtotal: ₹{item.price * item.quantity}</p>
                </div>
                <button className="remove-btn" onClick={() => dispatch(removeFromCart(index))}>
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3>Total: ₹{totalPrice}</h3>

            {(buttonDiscount > 0 || couponDiscount > 0) && (
              <>
                {buttonDiscount > 0 && <p>Button Discount ({buttonDiscount}%): -₹{buttonDiscountAmount}</p>}
                {couponDiscount > 0 && <p>Coupon Discount ({couponDiscount}%): -₹{couponDiscountAmount}</p>}
                <h2 className="final-price">Final: ₹{finalPrice}</h2>
              </>
            )}

            {/* Discount Buttons */}
            <div className="discount-buttons">
              <button onClick={() => dispatch(setButtonDiscount(10))}>10% OFF</button>
              <button onClick={() => dispatch(setButtonDiscount(20))}>20% OFF</button>
              <button onClick={() => dispatch(setButtonDiscount(30))}>30% OFF</button>
            </div>

            {/* Coupon Section */}
            <div className="coupon-section">
              <input type="text" placeholder="Enter Coupon Code" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
              <button onClick={applyCoupon}>Apply</button>
            </div>

            {message && <p className="coupon-message">{message}</p>}

            <button className="checkout-btn" onClick={() => navigate("/Order")}>
              Proceed to Checkout
            </button>
            <button className="clear-btn" onClick={() => dispatch(clearCart())}>Clear Cart</button>
            <button
              className="remove-discount-btn"
              onClick={() => {
                dispatch(setButtonDiscount(0));
                dispatch(setCouponDiscount(0));
                setCoupon("");
                setMessage("");
              }}
            >
              Remove Discount

              
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;