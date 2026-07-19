import "./Hero.css";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="tag">NEW ARRIVAL ✨</span>

        <h1>
          Discover Your
          <br />
          Perfect Style
        </h1>

        <p>
          Upgrade your wardrobe with premium fashion collections.
          Explore stylish outfits for Men, Women and Kids at the
          best prices.
        </p>

        <div className="hero-buttons">

          <Link to="/collection">
            <button className="shop-btn">
              Shop Now
            </button>
          </Link>

          <Link to="/about">
            <button className="learn-btn">
              Learn More
            </button>
          </Link>

        </div>

      </div>

      <div className="hero-right">

        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900"
          alt="Fashion"
        />

      </div>

    </section>
  );
};

export default Hero;