import React from "react";
import "./Seventh.css";

const Seventh = () => {
  return (
    <section className="luxury-section">
      <div className="luxury-card">

        {/* LEFT CONTENT */}
        <div className="luxury-content">
          <p className="location"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">
  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>
  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
</svg>
             SWISS ALPS</p>

          <h2>The Chedi Andermatt</h2>

          <div className="rating">
            ★★★★★ <span>5-Star Luxury</span>
          </div>

          <p className="desc">
            A sophisticated Alpine retreat combining Asian-inspired design
            with Swiss mountain grandeur and world-class skiing.
          </p>

          <div className="tags">
            <span>Ski-In/Ski-Out</span>
            <span>35m Indoor Pool</span>
            <span>Japanese Restaurant</span>
            <span>Private Chalets</span>
          </div>

          <div className="exclusive-box">
            <p className="exclusive-title">✔ EXCLUSIVE MEMBER BENEFIT</p>
            <p className="exclusive-text">
              Private ski guide & apres-ski spa experience
            </p>
          </div>

          <div className="price-row">
            <div>
              <p className="from">FROM</p>
              <h4>$1,500<span>/night</span></h4>
            </div>

            <button className="view-btn">
              View Details →
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="luxury-image" >
          <img
            src="/Groups (4).png"
            alt="Hotel" height="300px"
          />
        </div>

      </div>
    </section>
  );
};

export default Seventh;
