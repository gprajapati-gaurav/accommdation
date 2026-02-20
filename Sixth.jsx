import React from "react";
import "./Sixth.css"

function Sixth() {
  return (
    <div className="luxury-card">

      <div className="luxury-image">
       <img src="/Groups (3).png" alt=""   height="500px"/>
        
      </div>

      <div className="luxury-content">
        <p className="location"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">
  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>
  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
</svg>
          SANTORINI, GREECE</p>

        <h2>Canaves Oia Epitome</h2>

        <p className="rating">★★★★★ 5-Star Luxury</p>

        <p className="desc">
          Perched on the caldera cliffs, this architectural masterpiece offers
          breathtaking Aegean vistas and timeless Greek elegance.
        </p>

        <div className="features">
          <span>Infinity Pool Suites</span>
          <span>Wine Cellar Tours</span>
          <span>Helicopter Transfers</span>
          <span>Sunset Terraces</span>
        </div>

        <div className="benefit">
          <strong>✓ EXCLUSIVE MEMBER BENEFIT</strong>
          <p>Private caldera yacht tour with champagne dinner</p>
        </div>

        <div className="price-row">
          <div>
            <p className="from">FROM</p>
            <h3>$1,800/night</h3>
          </div>

          <button className="view-btn">
            View Details →
          </button>
        </div>
      </div>

    </div>
  );
}

export default Sixth;
