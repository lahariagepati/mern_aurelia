
import { useSelector } from "react-redux";

function Cart() {
  const cartItems = useSelector((state) => state.cart);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>YOUR CART</h1>
      <p>YOUR AURELIA SELECTION</p>

      {cartItems.length === 0 ? (
        <h3>Your cart is empty.</h3>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>
              </div>

            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>
        </>
      )}

    </div>
  );
}

export default Cart;
