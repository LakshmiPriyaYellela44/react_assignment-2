import React from "react";
import "./MainPage.css";
import FoodItemCard from "../components/FoodItemCard";

export default function MainPage({onExplore}) {
  return (
    <div className="mainpage">
      <div className="hero-section">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>Welcome to <span>Gayathri Luxury Ladies PG</span></h1>
          <p>Your comfort, our priority — with delicious food updates all day!</p>
          <button className="hero-btn" onClick={onExplore} >Explore Food Menu</button>
        </div>
      </div>

      <div className="about-section">
        <h2>About Our PG</h2>
        <p>
          At Gayathri Luxury PG, we redefine what “PG life” means. It’s not just about accommodation — it’s about living beautifully, safely, and conveniently. Every detail, from the interiors to the food, has been thoughtfully crafted to give you the perfect balance of luxury and affordability.
        </p>

        <div className="info-cards">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>
              Gayathri Luxury PG for Ladies<br />
              No. 43, Kaveri Layout, 3rd Cross, Tavarekere Main Road,
              Near Forum Mall & Behind Ayyappa Temple,
              BTM 1st Stage, Bengaluru – 560029
            </p>
          </div>

          <div className="info-card">
            <h3>📞 Contact</h3>
            <p>+91 98765 43210</p>
            <p>Available 24x7 for inquiries and visits</p>
          </div>

          <div className="info-card">
            <h3>🕒 Timings</h3>
            <p>Breakfast: 7:30 AM – 10:30 AM</p>
            <p>Lunch: 12:30 PM – 2:30 PM</p>
            <p>Dinner: 7:30 PM – 10:30 PM</p>
          </div>
        </div>
      </div>

      <div className="gallery-section">
        <h2>Gallery</h2>
        <div className="gallery-grid">
          <img src="https://content3.jdmagicbox.com/v2/comp/bangalore/u7/080pxx80.xx80.180809190933.u6u7/catalogue/gayathri-luxury-pg-for-ladies-tavarekeree-b-bangalore-paying-guest-accommodations-e34f2eq7g8.jpg" alt="PG Building" />
          <img src="https://content.jdmagicbox.com/v2/comp/bangalore/u7/080pxx80.xx80.180809190933.u6u7/catalogue/gayathri-luxury-pg-for-ladies-tavarekeree-b-bangalore-paying-guest-accommodations-4bew5riduf-250.jpg" />
          <img src="https://content.jdmagicbox.com/v2/comp/bangalore/b6/080pxx80.xx80.160126231635.s4b6/catalogue/gayathri-luxury-paying-guest-richmond-road-bangalore-paying-guest-accommodations-for-men-mskmu0.jpg" alt="Room Interior" />
          <img src="https://images.jdmagicbox.com/v2/comp/bangalore/h3/080p1223724222a6d1h3/catalogue/kkr-ideal-comforts-ladies-p-g-electronic-city-bangalore-paying-guest-accommodations-7zeeplm24g.jpg" alt="Kitchen" />
        </div>
      </div>
    </div>
  );
}
