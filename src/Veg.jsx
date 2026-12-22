import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { addToCart } from "./CartSlice";
import "./Veg.css";

// Store the vegetarian dishes and their details for the menu.
const vegDishes = [
  {
    id: 1,
    name: "Paneer Tikka",
    category: "Starters",
    price: 249,
    desc: "Soft paneer cubes marinated in aromatic spices and grilled to perfection.",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700"
  },
  {
    id: 2,
    name: "Veg Seekh Kebab",
    category: "Starters",
    price: 219,
    desc: "Delicious vegetable kebabs seasoned with traditional Indian spices.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=700"
  },
  {
    id: 3,
    name: "Crispy Corn",
    category: "Starters",
    price: 189,
    desc: "Golden crispy corn tossed with herbs, spices and fresh chillies.",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=700"
  },
  {
    id: 4,
    name: "Hara Bhara Kebab",
    category: "Starters",
    price: 199,
    desc: "Spinach and green pea patties with a delicate blend of spices.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
  },
  {
    id: 5,
    name: "Mushroom Tikka",
    category: "Starters",
    price: 229,
    desc: "Fresh mushrooms marinated in creamy yoghurt and tandoori spices.",
    image: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=700"
  },
  {
    id: 6,
    name: "Veg Spring Rolls",
    category: "Starters",
    price: 179,
    desc: "Crispy rolls filled with seasoned vegetables and served with dip.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=700"
  },
  {
    id: 7,
    name: "Paneer Butter Masala",
    category: "Main Course",
    price: 289,
    desc: "Cottage cheese cooked in a rich and creamy tomato butter gravy.",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700"
  },
  {
    id: 8,
    name: "Kadai Paneer",
    category: "Main Course",
    price: 279,
    desc: "Paneer cooked with capsicum and freshly ground kadai spices.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700"
  },
  {
    id: 9,
    name: "Palak Paneer",
    category: "Main Course",
    price: 259,
    desc: "Soft paneer cubes in a smooth and flavourful spinach gravy.",
    image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=700"
  },
  {
    id: 10,
    name: "Malai Kofta",
    category: "Main Course",
    price: 299,
    desc: "Soft vegetable dumplings served in a luxurious creamy gravy.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 11,
    name: "Dal Makhani",
    category: "Main Course",
    price: 239,
    desc: "Slow-cooked black lentils finished with butter and fresh cream.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
  },
  {
    id: 12,
    name: "Veg Kolhapuri",
    category: "Main Course",
    price: 249,
    desc: "Mixed vegetables cooked in a rich and spicy Kolhapuri masala.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700"
  },
  {
    id: 13,
    name: "Veg Dum Biryani",
    category: "Rice & Biryani",
    price: 249,
    desc: "Fragrant basmati rice layered with vegetables and aromatic spices.",
    image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700"
  },
  {
    id: 14,
    name: "Paneer Biryani",
    category: "Rice & Biryani",
    price: 279,
    desc: "Flavourful basmati rice cooked with paneer and biryani masala.",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
  },
  {
    id: 15,
    name: "Jeera Rice",
    category: "Rice & Biryani",
    price: 159,
    desc: "Light and aromatic basmati rice tempered with roasted cumin.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700"
  },
  {
    id: 16,
    name: "Mushroom Biryani",
    category: "Rice & Biryani",
    price: 259,
    desc: "Tender mushrooms cooked with fragrant rice and Indian spices.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=700"
  },
  {
    id: 17,
    name: "Veg Fried Rice",
    category: "Rice & Biryani",
    price: 199,
    desc: "Wok-tossed rice with fresh vegetables and aromatic seasoning.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=700"
  },
  {
    id: 18,
    name: "Schezwan Fried Rice",
    category: "Rice & Biryani",
    price: 219,
    desc: "Spicy fried rice tossed with vegetables and Schezwan sauce.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700"
  },
  {
    id: 19,
    name: "Margherita Pizza",
    category: "Continental",
    price: 279,
    desc: "Classic pizza topped with mozzarella, tomato and fresh basil.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700"
  },
  {
    id: 20,
    name: "Farmhouse Pizza",
    category: "Continental",
    price: 329,
    desc: "Loaded pizza with capsicum, onion, mushrooms and fresh vegetables.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700"
  },
  {
    id: 21,
    name: "White Sauce Pasta",
    category: "Continental",
    price: 269,
    desc: "Creamy Alfredo pasta with herbs and fresh vegetables.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=700"
  },
  {
    id: 22,
    name: "Red Sauce Pasta",
    category: "Continental",
    price: 249,
    desc: "Italian pasta tossed in a rich tomato and basil sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
  },
  {
    id: 23,
    name: "Veg Lasagna",
    category: "Continental",
    price: 299,
    desc: "Layers of pasta, vegetables, cheese and rich tomato sauce.",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=700"
  },
  {
    id: 24,
    name: "Grilled Veg Sandwich",
    category: "Continental",
    price: 189,
    desc: "Toasted sandwich filled with fresh vegetables and melted cheese.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700"
  },
  {
    id: 25,
    name: "Paneer Tikka Wrap",
    category: "Specials",
    price: 219,
    desc: "Spiced grilled paneer wrapped with crunchy vegetables and sauces.",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=700"
  },
  {
    id: 26,
    name: "Veg Hakka Noodles",
    category: "Specials",
    price: 199,
    desc: "Stir-fried noodles tossed with crunchy vegetables and sauces.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700"
  },
  {
    id: 27,
    name: "Chilli Paneer",
    category: "Specials",
    price: 239,
    desc: "Crispy paneer tossed with peppers and spicy Indo-Chinese sauce.",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700"
  },
  {
    id: 28,
    name: "Veg Manchurian",
    category: "Specials",
    price: 199,
    desc: "Vegetable dumplings tossed in a delicious Manchurian sauce.",
    image: "https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=700"
  },
  {
    id: 29,
    name: "Stuffed Cheese Kulcha",
    category: "Specials",
    price: 169,
    desc: "Soft Indian bread stuffed with cheese and aromatic herbs.",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
  },
  {
    id: 30,
    name: "Tandoori Veg Platter",
    category: "Specials",
    price: 349,
    desc: "A delicious assortment of grilled vegetables and paneer tikka.",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
  }
];

// This component displays the vegetarian menu and lets customers add dishes to the cart.
function Veg() {
  // This hook gives the component a way to send actions to the Redux store.
  const dispatch = useDispatch();

  return (
    <main className="aurelia-page">

      {/* Show the menu title and a short introduction. */}
      <header className="veg-simple-header">
        <p className="veg-eyebrow">AURELIA VEGETARIAN COLLECTION</p>
        <h1>THE VEGETARIAN COLLECTION</h1>
        <p>Fresh flavours. Thoughtfully crafted.</p>
      </header>

      {/* Display the dishes as a grid of cards. */}
      <section className="veg-menu-section">
        <div className="veg-grid">

          {/* Create one card for each dish in the list. */}
          {vegDishes.map((dish) => (
            <article className="veg-dish-card" key={dish.id}>

              <div className="veg-image-wrapper">
                <img src={dish.image} alt={dish.name} />
              </div>

              <div className="veg-card-body">
                <span className="veg-category">
                  {dish.category}
                </span>

                <h2>{dish.name}</h2>

                <p className="veg-description">
                  {dish.desc}
                </p>

                <div className="veg-card-bottom">
                  <span className="veg-price">
                    ₹{dish.price}
                  </span>
                </div>

                {/* Add this dish to the cart and show a confirmation message. */}
                <button
                  className="add-cart-button"
                  onClick={() => {
                    dispatch(addToCart(dish));
                    toast.success(`${dish.name} added to cart!`);
                  }}
                >
                  Add to Cart
                </button>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* Show the Aurelia name and closing message at the bottom of the page. */}
      <footer className="veg-simple-footer">
        <h2>AURELIA</h2>
        <p>THE ART OF DINING</p>
        <span>Crafted with elegance. Served with love.</span>
      </footer>

      {/* Show a temporary message after a dish is added to the cart. */}
      <ToastContainer position="bottom-center" autoClose={1000} />

    </main>
  );
}

export default Veg;