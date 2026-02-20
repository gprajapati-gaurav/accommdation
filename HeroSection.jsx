import React from 'react'
import "./Herosection.css";
const HeroSection = () => {
  return (
    
    <div className="hero">
   
      <div className="hero-content">
        <h1>
          The World's Finest <br />
          <span>Accommodations</span>
        </h1>

        <p>
          Access to 500+ hand-selected properties worldwide, each offering
          exclusive privileges reserved for our distinguished members.
        </p>

        <div className="buttons">
          <button className="primary-btn">Explore Collection</button>
          <button className="secondary-btn">Speak to a Curator</button>
        </div>
      </div>

      <div className="stats">
        <div>
          <h2>500+</h2>
          <p>CURATED HOTELS</p>
        </div>
        <div>
          <h2>85+</h2>
          <p>COUNTRIES</p>
        </div>
        <div>
          <h2>15+</h2>
          <p>YEARS EXPERIENCE</p>
        </div>
        <div>
          <h2>24/7</h2>
          <p>CONCIERGE SUPPORT</p>
        </div>
      </div>
    </div>
  )
}

export default HeroSection