import React from "react";
import "./Ninth.css";

const Ninth = () => {
  return (
    <>
     
      <section className="hero">
        <div className="overlay">
          <p className="hero-subtitle">LET US GUIDE YOU</p>

          <h1>
            Can’t Decide? Let Our Curators <br />
            <span>Create Your Perfect Journey</span>
          </h1>

          <p className="hero-desc">
            Share your travel dreams with our expert curators and receive a
            bespoke itinerary tailored to your every desire.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Request a Consultation
            </button>

            <button className="secondary-btn">
              Call +1(800) 555-0199
            </button>
          </div>
        </div>
      </section>

      {/* JOURNAL SECTION */}
      <section className="journal">
        <div className="journal-content">
          <div>
            <p className="journal-tag">JOURNAL</p>
            <h2>Travel Insights</h2>
          </div>

          <a href="/" className="view-all">
            View All Articles →
          </a>
        </div>
      </section>
    </>
  );
};

export default Ninth;
