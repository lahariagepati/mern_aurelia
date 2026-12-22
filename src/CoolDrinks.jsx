import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "./CoolDrinks.css";

// Store the drinks and their details for display on the page.
const coolDrinks = [
  {
    id: 101,
    name: "Classic Mojito",
    category: "Mocktails",
    price: 149,
    desc: "Refreshing mint leaves, fresh lime and sparkling soda served chilled.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
  },
  {
    id: 102,
    name: "Blue Lagoon",
    category: "Mocktails",
    price: 169,
    desc: "A vibrant blue citrus drink with a refreshing tropical flavour.",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=700"
  },
  {
    id: 103,
    name: "Virgin Pina Colada",
    category: "Mocktails",
    price: 189,
    desc: "A creamy tropical blend of pineapple and coconut.",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=700"
  },
  {
    id: 104,
    name: "Strawberry Mojito",
    category: "Mocktails",
    price: 169,
    desc: "Fresh strawberries, mint and lime blended into a fruity cooler.",
    image: "https://images.unsplash.com/photo-1499638309848-e9968540da83?w=700"
  },
  {
    id: 105,
    name: "Watermelon Cooler",
    category: "Mocktails",
    price: 139,
    desc: "Fresh watermelon juice with a hint of mint and lime.",
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=700"
  },
  {
    id: 106,
    name: "Sunset Paradise",
    category: "Mocktails",
    price: 179,
    desc: "A colourful blend of orange, pineapple and grenadine flavours.",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=700"
  },
  {
    id: 107,
    name: "Classic Cold Coffee",
    category: "Coffee & Shakes",
    price: 149,
    desc: "Rich chilled coffee blended with milk and a touch of sweetness.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
  },
  {
    id: 108,
    name: "Chocolate Frappe",
    category: "Coffee & Shakes",
    price: 189,
    desc: "Creamy chocolate coffee topped with a delicious frothy finish.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
  },
  {
    id: 109,
    name: "Caramel Macchiato",
    category: "Coffee & Shakes",
    price: 199,
    desc: "Smooth iced coffee with milk and rich caramel flavour.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
  },
  {
    id: 110,
    name: "Oreo Milkshake",
    category: "Coffee & Shakes",
    price: 179,
    desc: "A thick creamy milkshake blended with crunchy Oreo cookies.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
  },
  {
    id: 111,
    name: "KitKat Shake",
    category: "Coffee & Shakes",
    price: 189,
    desc: "A rich chocolate milkshake with crispy KitKat pieces.",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=700"
  },
  {
    id: 112,
    name: "Vanilla Bean Shake",
    category: "Coffee & Shakes",
    price: 159,
    desc: "Classic vanilla milkshake with a smooth and creamy texture.",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=700"
  },
  {
    id: 113,
    name: "Fresh Lime Soda",
    category: "Fresh Juices",
    price: 89,
    desc: "Fresh lime juice with sparkling soda and a refreshing twist.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
  },
  {
    id: 114,
    name: "Fresh Orange Juice",
    category: "Fresh Juices",
    price: 119,
    desc: "Freshly squeezed oranges served chilled and full of flavour.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
  },
  {
    id: 115,
    name: "Watermelon Juice",
    category: "Fresh Juices",
    price: 99,
    desc: "Naturally sweet watermelon juice served ice cold.",
    image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=700"
  },
  {
    id: 116,
    name: "Pineapple Juice",
    category: "Fresh Juices",
    price: 119,
    desc: "Tropical pineapple juice with a naturally sweet and tangy taste.",
    image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=700"
  },
  {
    id: 117,
    name: "Mango Juice",
    category: "Fresh Juices",
    price: 129,
    desc: "A delicious seasonal mango drink with a smooth fruity taste.",
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=700"
  },
  {
    id: 118,
    name: "Pomegranate Juice",
    category: "Fresh Juices",
    price: 149,
    desc: "Fresh pomegranate juice with a naturally rich fruity flavour.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
  },
  {
    id: 119,
    name: "Classic Lemon Iced Tea",
    category: "Iced Teas",
    price: 119,
    desc: "Chilled black tea infused with fresh lemon and light sweetness.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700"
  },
  {
    id: 120,
    name: "Peach Iced Tea",
    category: "Iced Teas",
    price: 139,
    desc: "Delicate peach flavour blended with refreshing chilled tea.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700"
  },
  {
    id: 121,
    name: "Green Apple Iced Tea",
    category: "Iced Teas",
    price: 139,
    desc: "A crisp green apple drink with refreshing tea and citrus notes.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=700"
  },
  {
    id: 122,
    name: "Berry Hibiscus Tea",
    category: "Iced Teas",
    price: 159,
    desc: "Floral hibiscus tea infused with delicious mixed berry flavours.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
  },
  {
    id: 123,
    name: "Passion Fruit Iced Tea",
    category: "Iced Teas",
    price: 149,
    desc: "Tropical passion fruit blended with chilled aromatic tea.",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700"
  },
  {
    id: 124,
    name: "Lemon Mint Iced Tea",
    category: "Iced Teas",
    price: 129,
    desc: "A refreshing combination of lemon, mint and chilled tea.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700"
  },
  {
    id: 125,
    name: "Rose Milk",
    category: "Special Drinks",
    price: 119,
    desc: "Chilled creamy milk infused with delicate rose essence.",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=700"
  },
  {
    id: 126,
    name: "Badam Milk",
    category: "Special Drinks",
    price: 139,
    desc: "Rich milk blended with almonds, saffron and aromatic cardamom.",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700"
  },
  {
    id: 127,
    name: "Kesar Pista Shake",
    category: "Special Drinks",
    price: 179,
    desc: "A luxurious blend of saffron, pistachios and chilled milk.",
    image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=700"
  },
  {
    id: 128,
    name: "Mango Lassi",
    category: "Special Drinks",
    price: 139,
    desc: "Traditional creamy yoghurt drink blended with ripe mangoes.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=700"
  },
  {
    id: 129,
    name: "Sweet Lassi",
    category: "Special Drinks",
    price: 109,
    desc: "A traditional chilled yoghurt drink with a smooth creamy finish.",
    image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=700"
  },
  {
    id: 130,
    name: "Chocolate Oreo Frappe",
    category: "Special Drinks",
    price: 199,
    desc: "A decadent iced chocolate frappe blended with Oreo and cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700"
  }
];

// This component displays the drinks menu and lets customers add drinks to the cart.
function CoolDrinks() {
  // This hook gives the component a way to send actions to the Redux store.
  const dispatch = useDispatch();

  // Add the selected drink to the cart and show a confirmation message.
  const handleAddToCart = (drink) => {
    dispatch(addToCart(drink));

    toast.success(`${drink.name} added to cart!`, {
      autoClose: 1000
    });
  };

  return (
    <main className="cool-page">

      {/* Show the drinks page title and introduction. */}
      <header className="cool-simple-header">
        <p className="cool-eyebrow">AURELIA REFRESHMENT COLLECTION</p>
        <h1>THE COOL DRINKS COLLECTION</h1>
        <p>Refreshing moments. Beautifully served.</p>
      </header>

      {/* Display the drinks as a grid of cards. */}
      <section className="cool-menu-section">

        <div className="cool-grid">

          {/* Create one card for each drink in the list. */}
          {coolDrinks.map((drink) => (

            <article className="cool-drink-card" key={drink.id}>

              <div className="cool-image-wrapper">
                <img
                  src={drink.image}
                  alt={drink.name}
                  loading="lazy"
                />
              </div>

              <div className="cool-card-body">

                <span className="cool-category">
                  {drink.category}
                </span>

                <h2>{drink.name}</h2>

                <p className="cool-description">
                  {drink.desc}
                </p>

                <div className="cool-card-bottom">
                  <span className="cool-price">
                    ₹{drink.price}
                  </span>
                </div>

                {/* Add this drink to the cart when clicked. */}
                <button
                  type="button"
                  className="cool-add-cart-button"
                  onClick={() => handleAddToCart(drink)}
                >
                  Add to Cart
                </button>

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* Show the Aurelia name and closing message at the bottom of the page. */}
      <footer className="cool-simple-footer">
        <h2>AURELIA</h2>
        <p>THE ART OF DINING</p>
        <span>Crafted with elegance. Served with love.</span>
      </footer>

      {/* Show temporary messages after a drink is added to the cart. */}
      <ToastContainer
        position="bottom-center"
        autoClose={1000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover={false}
        theme="light"
      />

    </main>
  );
}

export default CoolDrinks;