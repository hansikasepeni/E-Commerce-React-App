import "./Newsletter.css";

const Newsletter = () => {
  return (
    <div className="newsletter">
      <h2>Subscribe Now & Get 20% Off</h2>

      <p>
        Subscribe to our newsletter and stay updated with the latest
        collections, offers, and fashion trends.
      </p>

      <div className="newsletter-box">
        <input
          type="email"
          placeholder="Enter your email address"
        />

        <button>SUBSCRIBE</button>
      </div>
    </div>
  );
};

export default Newsletter;