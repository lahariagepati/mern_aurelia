import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Dessert.css";

// Store the desserts and their details for display on the page.
const desserts = [
  {
    id: 101,
    name: "Belgian Chocolate Cake",
    category: "Cakes",
    price: 299,
    desc: "Rich chocolate cake layered with smooth Belgian chocolate ganache.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
  },
  {
    id: 102,
    name: "Red Velvet Cake",
    category: "Cakes",
    price: 279,
    desc: "Soft red velvet sponge with a creamy cheese frosting.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=700"
  },
  {
    id: 103,
    name: "Classic Cheesecake",
    category: "Cakes",
    price: 319,
    desc: "Creamy baked cheesecake with a buttery biscuit base.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700"
  },
  {
    id: 104,
    name: "Black Forest Cake",
    category: "Cakes",
    price: 289,
    desc: "Chocolate sponge layered with cherries and whipped cream.",
    image: "https://images.unsplash.com/photo-1605807646983-377bc5a76493?w=700"
  },
  {
    id: 105,
    name: "New York Cheesecake",
    category: "Cakes",
    price: 329,
    desc: "A rich and velvety cheesecake with a golden crust.",
    image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=700"
  },
  {
    id: 106,
    name: "Chocolate Truffle Cake",
    category: "Cakes",
    price: 309,
    desc: "Decadent chocolate layers finished with silky truffle.",
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=700"
  },
  {
    id: 107,
    name: "Chocolate Éclair",
    category: "Pastries",
    price: 149,
    desc: "Delicate choux pastry filled with chocolate cream.",
    image: "https://images.unsplash.com/photo-1612203985729-70726954388c?w=700"
  },
  {
    id: 108,
    name: "French Macarons",
    category: "Pastries",
    price: 199,
    desc: "Delicate almond cookies with smooth flavoured fillings.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=700"
  },
  {
    id: 109,
    name: "Strawberry Tart",
    category: "Pastries",
    price: 189,
    desc: "Buttery tart shell filled with vanilla cream and strawberries.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
  },
  {
    id: 110,
    name: "Chocolate Brownie",
    category: "Pastries",
    price: 169,
    desc: "Fudgy chocolate brownie with a rich cocoa flavour.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700"
  },
  {
    id: 111,
    name: "Blueberry Muffin",
    category: "Pastries",
    price: 139,
    desc: "Freshly baked muffin bursting with juicy blueberries.",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=700"
  },
  {
    id: 112,
    name: "Vanilla Croissant",
    category: "Pastries",
    price: 159,
    desc: "Flaky golden pastry with a delicate vanilla filling.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700"
  },
  {
    id: 113,
    name: "Gulab Jamun",
    category: "Indian Desserts",
    price: 129,
    desc: "Soft milk dumplings soaked in fragrant sugar syrup.",
    image: "https://images.unsplash.com/photo-1666190092159-9d6e4f6e1a0b?w=700"
  },
  {
    id: 114,
    name: "Rasmalai",
    category: "Indian Desserts",
    price: 159,
    desc: "Soft cottage cheese discs in creamy saffron milk.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700"
  },
  {
    id: 115,
    name: "Kesar Kulfi",
    category: "Indian Desserts",
    price: 119,
    desc: "Traditional frozen dessert infused with saffron and nuts.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"
  },
  {
    id: 116,
    name: "Shahi Tukda",
    category: "Indian Desserts",
    price: 179,
    desc: "Crispy bread soaked in rich rabri and garnished with nuts.",
    image: "https://images.unsplash.com/photo-1605197161470-5d8e3e6f6e8d?w=700"
  },
  {
    id: 117,
    name: "Gajar Ka Halwa",
    category: "Indian Desserts",
    price: 149,
    desc: "Slow-cooked carrot pudding with ghee and dry fruits.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
  },
  {
    id: 118,
    name: "Moong Dal Halwa",
    category: "Indian Desserts",
    price: 169,
    desc: "Traditional rich lentil dessert prepared with pure ghee.",
    image: "https://images.unsplash.com/photo-1605197161470-5d8e3e6f6e8d?w=700"
  },
  {
    id: 119,
    name: "Vanilla Bean Ice Cream",
    category: "Ice Creams",
    price: 129,
    desc: "Classic vanilla ice cream made with a smooth creamy texture.",
    image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=700"
  },
  {
    id: 120,
    name: "Chocolate Fudge Sundae",
    category: "Ice Creams",
    price: 199,
    desc: "Chocolate ice cream topped with warm fudge and nuts.",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"
  },
  {
    id: 121,
    name: "Strawberry Ice Cream",
    category: "Ice Creams",
    price: 139,
    desc: "Smooth strawberry ice cream with a fruity finish.",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=700"
  },
  {
    id: 122,
    name: "Pistachio Gelato",
    category: "Ice Creams",
    price: 189,
    desc: "Italian-style gelato with a rich pistachio flavour.",
    image: "https://images.unsplash.com/photo-1501446529957-6226bd447c46?w=700"
  },
  {
    id: 123,
    name: "Mango Sorbet",
    category: "Ice Creams",
    price: 149,
    desc: "Refreshing mango sorbet made with fruity flavours.",
    image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=700"
  },
  {
    id: 124,
    name: "Salted Caramel Ice Cream",
    category: "Ice Creams",
    price: 169,
    desc: "Creamy ice cream with a delicious salted caramel swirl.",
    image: "https://images.unsplash.com/photo-1505394033641-40c6ad1178d7?w=700"
  },
  {
    id: 125,
    name: "Tiramisu",
    category: "Signature Desserts",
    price: 289,
    desc: "Classic Italian dessert with coffee-soaked sponge and mascarpone.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=700"
  },
  {
    id: 126,
    name: "Crème Brûlée",
    category: "Signature Desserts",
    price: 269,
    desc: "Silky vanilla custard with a crisp caramelised sugar top.",
    image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=700"
  },
  {
    id: 127,
    name: "Chocolate Lava Cake",
    category: "Signature Desserts",
    price: 249,
    desc: "Warm chocolate cake with a flowing molten centre.",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=700"
  },
  {
    id: 128,
    name: "Panna Cotta",
    category: "Signature Desserts",
    price: 229,
    desc: "Italian vanilla cream dessert served with berry sauce.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700"
  },
  {
    id: 129,
    name: "Lotus Biscoff Cheesecake",
    category: "Signature Desserts",
    price: 299,
    desc: "Creamy cheesecake topped with caramelised biscuit spread.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700"
  },
  {
    id: 130,
    name: "Waffle with Maple Syrup",
    category: "Signature Desserts",
    price: 219,
    desc: "Golden Belgian waffle served with maple syrup and cream.",
    image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=700"
  }
];

// This component displays the dessert menu and lets customers add desserts to the cart.
function Dessert() {
  // This hook gives the component a way to send actions to the Redux store.
  const dispatch = useDispatch();

  // Add the selected dessert to the cart and show a confirmation message.
  const handleAddToCart = (dish) => {
    dispatch(addToCart(dish));
    toast.success(`${dish.name} added to cart!`);
  };

  return (
    <>
      <main className="aurelia-dessert-page">

        {/* Show the dessert page title and introduction. */}
        <header className="dessert-simple-header">
          <p className="dessert-eyebrow">AURELIA PATISSERIE</p>
          <h1>THE DESSERT COLLECTION</h1>
          <p>A little sweetness, a lasting impression.</p>
        </header>

        {/* Display the desserts as a grid of cards. */}
        <section className="dessert-menu-section">
          <div className="dessert-grid">

            {/* Create one card for each dessert in the list. */}
            {desserts.map((dish) => (
              <article className="dessert-card" key={dish.id}>

                <div className="dessert-image-wrapper">
                  <img src={dish.image} alt={dish.name} />
                </div>

                <div className="dessert-card-body">

                  <span className="dessert-category">
                    {dish.category}
                  </span>

                  <h2>{dish.name}</h2>

                  <p className="dessert-description">
                    {dish.desc}
                  </p>

                  <div className="dessert-card-bottom">
                    <span className="dessert-price">
                      ₹{dish.price}
                    </span>
                  </div>

                  {/* Add this dessert to the cart when clicked. */}
                  <button
                    onClick={() => handleAddToCart(dish)}
                  >
                    Add to Cart
                  </button>

                </div>
              </article>
            ))}

          </div>
        </section>

        {/* Show the Aurelia name and closing message at the bottom of the page. */}
        <footer className="dessert-simple-footer">
          <h2>AURELIA</h2>
          <p>THE ART OF DINING</p>
          <span>Crafted with elegance. Served with love.</span>
        </footer>

      </main>

      {/* Show temporary messages after a dessert is added to the cart. */}
      <ToastContainer position="bottom-center" autoClose={2000} />

    </>
  );
}

export default Dessert;