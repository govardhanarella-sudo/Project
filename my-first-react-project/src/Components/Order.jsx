import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/Cart/CartSlice";
import { QRCodeCanvas } from "qrcode.react";
import "./Order.css";
import { useNavigate } from "react-router-dom";

function Order() {

  const cartItems = useSelector((state) => state.cart.items);
  const buttonDiscount = useSelector((state) => state.cart.buttonDiscount);
  const couponDiscount = useSelector((state) => state.cart.couponDiscount);

  const dispatch = useDispatch();

  const [paymentType, setPaymentType] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [placedOrder, setPlacedOrder] = useState([]);
  const [placedFinal, setPlacedFinal] = useState(0);

  const upiId = "govardhan@upi";

  // Total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Discounts
  const buttonDiscountAmount = (totalPrice * buttonDiscount) / 100;
  const couponDiscountAmount = (totalPrice * couponDiscount) / 100;

  const finalPrice =
    totalPrice - buttonDiscountAmount - couponDiscountAmount;

  // UPI Payment URL
  const upiPaymentData =
    `upi://pay?pa=6300170822-6@ibl&pn=GovardhanKitchen&am=${finalPrice}&cu=INR`;

  const confirmPayment = () => {

    if (!paymentType) {
      alert("Please select payment method");
      
      return;

    }

    setPlacedOrder(cartItems.map(item => ({ ...item })));
    setPlacedFinal(finalPrice);

    setOrderPlaced(true);

    dispatch(clearCart());

    alert(`Payment Successful via ${paymentType}`);

  };

  return (

    <div className="order-container">

      <div className="order-card">

        {!orderPlaced ? (

          <>
            <h2>Order Summary</h2>

            {cartItems.map(item => (

              <div key={item.id} className="order-item">

                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>

              </div>

            ))}

            {buttonDiscount > 0 && (
              <p>Button Discount: -₹{buttonDiscountAmount}</p>
            )}

            {couponDiscount > 0 && (
              <p>Coupon Discount: -₹{couponDiscountAmount}</p>
            )}

            <h3>Final Total: ₹{finalPrice}</h3>

            {/* Payment section */}

            <div className="payment-section">

              <h4>Select Payment Method</h4>

              <button
                className={paymentType === "QR Code" ? "selected" : ""}
                onClick={() => {
                  setPaymentType("QR Code");
                  setShowQR(true);
                }}
              >
                QR Code
              </button>

              <button
                className={paymentType === "Card" ? "selected" : ""}
                onClick={() => {
                  setPaymentType("Card");
                  setShowQR(false);
                }}
              >
                Card
              </button>

              {/* QR Code */}

              {showQR && paymentType === "QR Code" && (

                <div className="qr-code-container">

                  <QRCodeCanvas
                    value={upiPaymentData}
                    size={200}
                    level="H"
                    includeMargin={true}
                  />

                  <p>Scan to Pay ₹{finalPrice}</p>

                  <p>UPI ID: {upiId}</p>

                </div>

              )}

              <button
                className="place-order-btn"
                onClick={confirmPayment}
              >
                Confirm Payment & Place Order
              </button>

            </div>

          </>

        ) : (

          <>
            <h2>Order Completed Successfully</h2>

            {placedOrder.map(item => (

              <div key={item.id} className="order-item">

                <span>
                  {item.name} × {item.quantity}
                </span>

                <span>
                  ₹{item.price * item.quantity}
                </span>

              </div>

            ))}

            <h3>Total Paid: ₹{placedFinal}</h3>

            <p className="success-message">
              Payment Completed via {paymentType}
            </p>

          </>

        )}

      </div>

    </div>

  );
}

export default Order;