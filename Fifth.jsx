import React from 'react'
import "./Fifth.css"

const Fifth = () => {
  return (
    <div>
      <section class="resort-section">
  <div class="resort-card">

    {/* <!-- Left Content --> */}
    <div class="resort-content">

      <p class="location"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">
  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>
  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
</svg>
        ST. BARTHELEMY</p>
      <h2>Cheval Blanc St-Barth</h2>

      <div class="rating">
        ⭐⭐⭐⭐⭐ <span>5-Star Luxury</span>
      </div>

      <p class="desc">
        An intimate sanctuary on the pristine shores of St. Barth,
        where French sophistication meets Caribbean charm.
      </p>

      <div class="tags">
        <span>Ocean View Suites</span>
        <span>Guerlain Spa</span>
        <span>Private Yacht</span>
        <span>Michelin Dining</span>
      </div>

      <div class="exclusive-box">
        <strong>✓ EXCLUSIVE MEMBER BENEFIT</strong>
        <p>Room upgrade & exclusive beach cabana access</p>
      </div>

      <div class="bottom">
        <div class="price">
          <p>FROM</p>
          <h3>$3,200<span>/night</span></h3>
        </div>

        <button class="btn">View Details →</button>
      </div>

    </div>

    {/* <!-- Right Image --> */}
    <div class="resort-image">
      <img src="/Image (4).png" alt="" />
      <span class="badge">Ultra Luxury</span>
      <span class="heart">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
</svg>
      </span>
    </div>

  </div>
</section>

    </div>
  )
}

export default Fifth