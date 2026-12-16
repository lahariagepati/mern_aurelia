
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import QRCode from "react-qr-code";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} from "./CartSlice";

import "./Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const upiLink = `upi://pay?pa=9177448097@ybl&pn=srinitha&am=${totalAmount.toFixed(2)}&cu=INR`;

  const handleRemove = (dish) => {
    dispatch(removeFromCart(dish.id));
    toast.success(`${dish.name} removed from cart!`);
  };

  const handleClearCart = () => {
    if (cartItems.length === 0) return;

    dispatch(clearCart());
    toast.info("Your cart has been cleared!");
  };

  const handleIncrease = (dish) => {
    dispatch(increaseQuantity(dish.id));
    toast.success("Quantity increased!");
  };

  const handleDecrease = (dish) => {
    if (dish.quantity > 1) {
      dispatch(decreaseQuantity(dish.id));
      toast.info("Quantity decreased!");
    } else {
      toast.warning("Minimum quantity is 1. Remove the item instead.");
    }
  };

  return (
    <div className="cart-page">

      <div className="cart-heading">
        <span>YOUR SELECTION</span>
        <h1>Shopping Cart</h1>
        <p>Every flavour deserves a place at your table.</p>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty</h2>
          <p>Discover something delicious from our menu.</p>
        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-items">

            {cartItems.map((dish) => (

              <div className="cart-item" key={dish.id}>

                <img
                  src={dish.image}
                  alt={dish.name}
                  className="cart-image"
                />

                <div className="cart-details">

                  <h2>{dish.name}</h2>

                  <p className="cart-price">
                    ₹{dish.price}
                  </p>

                  <div className="quantity-controls">

                    <button
                      type="button"
                      onClick={() => handleDecrease(dish)}
                    >
                      −
                    </button>

                    <span>{dish.quantity}</span>

                    <button
                      type="button"
                      onClick={() => handleIncrease(dish)}
                    >
                      +
                    </button>

                  </div>

                  <button
                    type="button"
                    className="remove-cart-button"
                    onClick={() => handleRemove(dish)}
                  >
                    ✕ Remove from Cart
                  </button>

                </div>

                <div className="item-total">
                  ₹{(dish.price * dish.quantity).toFixed(2)}
                </div>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalAmount.toFixed(2)}</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total Amount</span>
              <strong>₹{totalAmount.toFixed(2)}</strong>
            </div>

            <button
              type="button"
              className="clear-cart-button"
              onClick={handleClearCart}
            >
              Clear Entire Cart
            </button>

            {/* UPI QR PAYMENT */}

            <div className="qr-payment">

              <h2>Scan & Pay</h2>

              <p>Scan this QR code using any UPI app.</p>

              <div className="qr-code-container">
                <QRCode
                  value={upiLink}
                  size={190}
                  level="H"
                />
              </div>

              <h3>
                Pay ₹{totalAmount.toFixed(2)}
              </h3>

              <p className="upi-name">
                UPI: 9177448097@ybl
              </p>

            </div>

          </div>

        </div>

      )}

      {/* TOAST NOTIFICATIONS */}

      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="light"
        closeOnClick
        pauseOnHover
      />

    </div>
  );
}

export default Cart;
