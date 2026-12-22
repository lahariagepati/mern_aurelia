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

// This component displays the cart, order total, and payment QR code.
function Cart() {
  // This hook lets the component send actions to the Redux store.
  const dispatch = useDispatch();

  // This hook reads the cart items from the Redux store.
  const cartItems = useSelector((state) => state.cart);

  // Add each item's price times its quantity to get the order amount.
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Add the quantities of all items to get the number of items in the cart.
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Create a UPI payment link using the current order amount.
  const upiLink = `upi://pay?pa=9177448097@ybl&pn=srinitha&am=${totalAmount.toFixed(2)}&cu=INR`;

  // Remove the selected dish and show a confirmation message.
  const handleRemove = (dish) => {
    dispatch(removeFromCart(dish.id));

    toast.success(`${dish.name} removed from cart!`, {
      autoClose: 2500
    });
  };

  // Clear all cart items, unless the cart is already empty.
  const handleClearCart = () => {
    if (cartItems.length === 0) return;

    dispatch(clearCart());

    toast.info("Your cart has been cleared!", {
      autoClose: 2500
    });
  };

  // Add one to the selected dish's quantity and show a message.
  const handleIncrease = (dish) => {
    dispatch(increaseQuantity(dish.id));

    toast.success("Quantity increased!", {
      autoClose: 2000
    });
  };

  // Subtract one from the quantity if it is above one.
  // If it is already one, show a message instead.
  const handleDecrease = (dish) => {
    if (dish.quantity > 1) {
      dispatch(decreaseQuantity(dish.id));

      toast.info("Quantity decreased!", {
        autoClose: 2000
      });
    } else {
      toast.warning("Minimum quantity is 1. Remove the item instead.", {
        autoClose: 2500
      });
    }
  };

  return (
    <div className="cart-page">

      {/* Show the cart page title and a short message. */}
      <div className="cart-heading">
        <span>YOUR SELECTION</span>
        <h1>Shopping Cart</h1>
        <p>Every flavour deserves a place at your table.</p>
      </div>

      {/* Show an empty-cart message when there are no items. */}
      {cartItems.length === 0 ? (

        /* EMPTY CART */

        <div className="empty-cart">
          <div className="empty-cart-icon">♡</div>
          <h2>Your Cart is Empty</h2>
          <p>Discover something delicious from our menu.</p>
        </div>

      ) : (

        <div className="cart-layout">

          {/* Show each cart item with its image, price, and controls. */}
          <div className="cart-items">

            {/* Create one cart row for each dish. */}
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

                  {/* Let the user decrease or increase this dish's quantity. */}
                  <div className="quantity-controls">

                    <button
                      type="button"
                      onClick={() => handleDecrease(dish)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{dish.quantity}</span>

                    <button
                      type="button"
                      onClick={() => handleIncrease(dish)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  {/* Remove this dish from the cart. */}
                  <button
                    type="button"
                    className="remove-cart-button"
                    onClick={() => handleRemove(dish)}
                  >
                    ✕ Remove from Cart
                  </button>

                </div>

                {/* Show the price for this dish at its current quantity. */}
                <div className="item-total">
                  ₹{(dish.price * dish.quantity).toFixed(2)}
                </div>

              </div>

            ))}

          </div>

          {/* Show the item count, subtotal, and cart actions. */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{totalItems}</span>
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

            {/* Clear every item from the cart. */}
            <button
              type="button"
              className="clear-cart-button"
              onClick={handleClearCart}
            >
              Clear Entire Cart
            </button>

            {/* Show a QR code that customers can scan to pay by UPI. */}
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

              <h3>Pay ₹{totalAmount.toFixed(2)}</h3>

              <p className="upi-name">
                UPI: 9177448097@ybl
              </p>

            </div>

          </div>

        </div>

      )}

      {/* Display temporary messages after cart actions. */}
      <ToastContainer position="bottom-center" autoClose={2000} />

    </div>
  );
}

export default Cart;