import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Nonveg.css";

// Store the non-vegetarian dishes and their details for the menu.
const nonVegDishes = [
  {
    id: 201,
    name: "Chicken Tikka",
    category: "Starters",
    price: 299,
    desc: "Tender chicken pieces marinated in yoghurt and aromatic spices, grilled to perfection.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700"
  },
  {
    id: 202,
    name: "Chicken 65",
    category: "Starters",
    price: 269,
    desc: "Crispy fried chicken tossed with curry leaves, chillies and signature spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 203,
    name: "Chicken Lollipop",
    category: "Starters",
    price: 289,
    desc: "Juicy chicken wings coated in a spicy, crispy Indo-Chinese glaze.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=700"
  },
  {
    id: 204,
    name: "Tandoori Chicken",
    category: "Starters",
    price: 349,
    desc: "Classic tandoori chicken infused with smoky flavours and Indian spices.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=700"
  },
  {
    id: 205,
    name: "Chicken Malai Kebab",
    category: "Starters",
    price: 319,
    desc: "Creamy chicken kebabs delicately flavoured with herbs and mild spices.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
  },
  {
    id: 206,
    name: "Fish Fingers",
    category: "Starters",
    price: 279,
    desc: "Golden crispy fish strips served with a refreshing dipping sauce.",
    image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=700"
  },
  {
    id: 207,
    name: "Butter Chicken",
    category: "Chicken Mains",
    price: 329,
    desc: "Tender chicken simmered in a rich tomato, butter and cream gravy.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 208,
    name: "Chicken Tikka Masala",
    category: "Chicken Mains",
    price: 319,
    desc: "Grilled chicken tikka cooked in a flavourful spiced tomato gravy.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700"
  },
  {
    id: 209,
    name: "Andhra Chicken Curry",
    category: "Chicken Mains",
    price: 299,
    desc: "Traditional Andhra-style chicken curry with bold regional spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 210,
    name: "Chicken Chettinad",
    category: "Chicken Mains",
    price: 319,
    desc: "South Indian chicken curry prepared with roasted Chettinad spices.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700"
  },
  {
    id: 211,
    name: "Chicken Korma",
    category: "Chicken Mains",
    price: 329,
    desc: "Mild and creamy chicken curry with cashews and aromatic spices.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
  },
  {
    id: 212,
    name: "Grilled Chicken",
    category: "Chicken Mains",
    price: 379,
    desc: "Juicy grilled chicken seasoned with herbs and a special house marinade.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=700"
  },
  {
    id: 213,
    name: "Mutton Rogan Josh",
    category: "Mutton Mains",
    price: 399,
    desc: "Slow-cooked mutton in a rich Kashmiri gravy with fragrant spices.",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=700"
  },
  {
    id: 214,
    name: "Mutton Keema",
    category: "Mutton Mains",
    price: 349,
    desc: "Minced mutton cooked with onions, tomatoes and traditional spices.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 215,
    name: "Mutton Curry",
    category: "Mutton Mains",
    price: 379,
    desc: "Tender mutton pieces simmered in a rich traditional curry.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700"
  },
  {
    id: 216,
    name: "Mutton Sukka",
    category: "Mutton Mains",
    price: 369,
    desc: "Dry-style mutton preparation tossed with roasted spices and curry leaves.",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=700"
  },
  {
    id: 217,
    name: "Mutton Pepper Fry",
    category: "Mutton Mains",
    price: 389,
    desc: "Spicy mutton tossed with freshly crushed black pepper and herbs.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 218,
    name: "Mutton Masala",
    category: "Mutton Mains",
    price: 379,
    desc: "Aromatic mutton masala prepared with onions and freshly ground spices.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700"
  },
  {
    id: 219,
    name: "Apollo Fish",
    category: "Seafood",
    price: 299,
    desc: "Crispy fish tossed in a spicy and tangy signature sauce.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
  },
  {
    id: 220,
    name: "Prawn Masala",
    category: "Seafood",
    price: 349,
    desc: "Fresh prawns cooked in a rich coastal-style masala gravy.",
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=700"
  },
  {
    id: 221,
    name: "Grilled Fish",
    category: "Seafood",
    price: 379,
    desc: "Fresh fish grilled with herbs, lemon and aromatic seasonings.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
  },
  {
    id: 222,
    name: "Fish Curry",
    category: "Seafood",
    price: 329,
    desc: "Traditional fish curry prepared with coconut and coastal spices.",
    image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=700"
  },
  {
    id: 223,
    name: "Garlic Butter Prawns",
    category: "Seafood",
    price: 369,
    desc: "Juicy prawns sautéed in butter, garlic and fresh herbs.",
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=700"
  },
  {
    id: 224,
    name: "Chilli Garlic Fish",
    category: "Seafood",
    price: 339,
    desc: "Fish fillets tossed with garlic, chillies and a delicious spicy sauce.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
  },
  {
    id: 225,
    name: "Hyderabadi Chicken Biryani",
    category: "Rice & Biryani",
    price: 299,
    desc: "Authentic dum biryani layered with basmati rice and aromatic chicken.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700"
  },
  {
    id: 226,
    name: "Mutton Dum Biryani",
    category: "Rice & Biryani",
    price: 379,
    desc: "Slow-cooked mutton and fragrant basmati rice prepared in dum style.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
  },
  {
    id: 227,
    name: "Chicken Fried Rice",
    category: "Rice & Biryani",
    price: 249,
    desc: "Wok-tossed rice with chicken, vegetables and aromatic sauces.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700"
  },
  {
    id: 228,
    name: "Prawn Biryani",
    category: "Rice & Biryani",
    price: 349,
    desc: "Flavourful basmati rice cooked with prawns and coastal spices.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=700"
  },
  {
    id: 229,
    name: "Chicken Schezwan Rice",
    category: "Rice & Biryani",
    price: 269,
    desc: "Spicy chicken fried rice tossed with Schezwan sauce and vegetables.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700"
  },
  {
    id: 230,
    name: "Special Mixed Biryani",
    category: "Rice & Biryani",
    price: 429,
    desc: "A signature combination of chicken, mutton and fragrant basmati rice.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700"
  }
];

// This component displays the non-vegetarian menu and lets customers add dishes to the cart.
function Nonveg() {
  // This hook gives the component a way to send actions to the Redux store.
  const dispatch = useDispatch();

  // Add the selected dish to the cart and show a confirmation message.
  const handleAddToCart = (dish) => {
    dispatch(addToCart(dish));
    toast.success(`${dish.name} added to cart!`);
  };

  return (
    <>
      <main className="aurelia-nonveg-page">

        {/* Show the menu title and a short introduction. */}
        <header className="nonveg-simple-header">
          <p className="nonveg-eyebrow">
            AURELIA SIGNATURE COLLECTION
          </p>

          <h1>THE NON-VEGETARIAN COLLECTION</h1>

          <p>Bold flavours. Exquisite experiences.</p>
        </header>

        {/* Display the dishes as a grid of cards. */}
        <section className="nonveg-menu-section">
          <div className="nonveg-grid">

            {/* Create one card for each dish in the list. */}
            {nonVegDishes.map((dish) => (
              <article className="nonveg-dish-card" key={dish.id}>

                <div className="nonveg-image-wrapper">
                  <img src={dish.image} alt={dish.name} />
                </div>

                <div className="nonveg-card-body">

                  <span className="nonveg-category">
                    {dish.category}
                  </span>

                  <h2>{dish.name}</h2>

                  <p className="nonveg-description">
                    {dish.desc}
                  </p>

                  <div className="nonveg-card-bottom">
                    <span className="nonveg-price">
                      ₹{dish.price}
                    </span>
                  </div>

                  {/* Add this dish to the cart when clicked. */}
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
        <footer className="nonveg-simple-footer">
          <h2>AURELIA</h2>
          <p>THE ART OF DINING</p>
          <span>Crafted with elegance. Served with love.</span>
        </footer>

      </main>

      {/* Show a temporary message after a dish is added to the cart. */}
      <ToastContainer position="bottom-center" autoClose={2000} />

    </>
  );
}

export default Nonveg;