import React from "react";
import "./AboutUs.css";

// This component displays the About Us page for Aurelia.
function AboutUs() {
  // The page uses fixed content, so it does not need any React hooks.
  return (
    <div className="about-page">
      {/* This section introduces Aurelia with a title and short message. */}
      <section className="about-hero">
        <div className="about-hero-overlay">
          <span className="about-label">THE STORY OF AURELIA</span>
          <h1>
            More Than a Meal.<br />
            <span>A Beautiful Experience.</span>
          </h1>
          <p>
            Where passion meets perfection, and every flavour tells a story.
          </p>
        </div>
      </section>

      {/* This section shares Aurelia's story alongside a restaurant photo. */}
      <section className="about-intro">
        <div className="about-intro-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
            alt="Elegant restaurant dining"
          />
        </div>

        <div className="about-intro-content">
          <span className="about-label">WELCOME TO AURELIA</span>
          <h2>
            A Taste of <span>Elegance</span>
          </h2>
          <p>
            AURELIA was born from a simple belief: dining should be an
            experience that stays with you long after the last bite.
          </p>
          <p>
            We bring together carefully selected ingredients, inspired
            culinary artistry and warm hospitality to create moments worth
            remembering.
          </p>
          <p>
            From comforting classics to exquisite creations, every dish
            reflects our love for exceptional food.
          </p>
          <div className="about-signature">With love, AURELIA</div>
        </div>
      </section>

      {/* This section describes Aurelia's values in three cards. */}
      <section className="about-philosophy">
        <span className="about-label">WHAT MAKES US SPECIAL</span>
        <h2>Our Philosophy</h2>
        <p className="about-section-description">
          Beautiful food. Thoughtful details. Unforgettable memories.
        </p>

        <div className="about-values">
          <div className="about-value-card">
            <span>01</span>
            <h3>Fresh Ingredients</h3>
            <p>
              We believe exceptional flavours begin with fresh, carefully
              selected ingredients.
            </p>
          </div>

          <div className="about-value-card">
            <span>02</span>
            <h3>Artful Cooking</h3>
            <p>
              Every plate is thoughtfully prepared, combining creativity with
              culinary craftsmanship.
            </p>
          </div>

          <div className="about-value-card">
            <span>03</span>
            <h3>Warm Hospitality</h3>
            <p>
              We create a welcoming atmosphere where every guest feels special
              and every visit matters.
            </p>
          </div>
        </div>
      </section>

      {/* This section describes the dining experience and shows the interior. */}
      <section className="about-experience">
        <div className="about-experience-content">
          <span className="about-label">THE AURELIA EXPERIENCE</span>
          <h2>
            Crafted with Passion.<br />
            <span>Served with Love.</span>
          </h2>
          <p>
            Whether it is a relaxed lunch, a family celebration, a romantic
            dinner or a sweet ending to your day, AURELIA makes every occasion
            feel extraordinary.
          </p>
        </div>

        <div className="about-experience-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85"
            alt="Restaurant interior"
          />
        </div>
      </section>

      {/* This final section ends the page with an invitation to visit. */}
      <section className="about-quote">
        <span>✦</span>
        <h2>
          Every visit tells a story.<br />
          Let yours begin here.
        </h2>
        <p>EXPERIENCE THE ART OF DINING</p>
      </section>
    </div>
  );
}

export default AboutUs;