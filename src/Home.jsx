
import React from "react";
import { Link } from "react-router-dom";
import "./home.css";


      function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">AN EXPERIENCE BEYOND TASTE</p>
          <h1>
            Where Every<br />
            <span>Flavor</span> Tells a Story.
          </h1>
          <p>
            Discover extraordinary flavors, timeless recipes
            and unforgettable dining experiences at Aurelia.
          </p>
          <Link to="/veg" className="explore-btn">
            EXPLORE OUR MENU →
          </Link>
        </div>

        <div className="hero-bottom">
          <span>EST. WITH LOVE</span>
          <span>GOOD FOOD. BEAUTIFUL MOMENTS.</span>
        </div>
      </section>

      {/* FOOD VARIETIES */}
      <section className="varieties">
        <div className="variety-heading">
          <p className="section-tag">A WORLD OF FLAVORS</p>
          <h2>Something for Every <span>Craving.</span></h2>
          <p>
            Explore our carefully curated collections of delicious food.
          </p>
        </div>

        <div className="food-cards">

          <Link to="/veg" className="food-card">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554"
              alt="Vegetarian food"
            />
            <div className="card-content">
              <span>01 / FRESH & DELIGHTFUL</span>
              <h3>Vegetarian</h3>
              <p>Fresh ingredients, vibrant colors and beautiful flavors.</p>
              <b>EXPLORE VEG →</b>
            </div>
          </Link>

          <Link to="/nonveg" className="food-card">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947"
              alt="Non vegetarian food"
            />
            <div className="card-content">
              <span>02 / RICH & FLAVORFUL</span>
              <h3>Non-Vegetarian</h3>
              <p>Rich spices, delightful preparations and unforgettable taste.</p>
              <b>EXPLORE NONVEG →</b>
            </div>
          </Link>

          <Link to="/dessert" className="food-card">
            <img
              src="https://images.unsplash.com/photo-1488477181946-6428a0291777"
              alt="Desserts"
            />
            <div className="card-content">
              <span>03 / SWEET INDULGENCE</span>
              <h3>Desserts</h3>
              <p>A little sweetness to make every moment memorable.</p>
              <b>EXPLORE DESSERTS →</b>
            </div>
          </Link>

        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="experience">
        <p>THE AURELIA EXPERIENCE</p>
        <h2>Good Food is an Art.<br />
          <span>We Make it Beautiful.</span>
        </h2>
        <Link to="/aboutus">KNOW MORE ABOUT US →</Link>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <h2>AURELIA<span>.</span></h2>
        <p>Where every flavor tells a story.</p>
        
        <small>© 2026 AURELIA. ALL RIGHTS RESERVED.</small>
      </footer>

    </div>
  );
}

export default Home;
