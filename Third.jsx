import React from 'react'
import "./Third.css"

const Third = () => {
  return (
    <div>
      <div className="collection-section">
      <section className="collection">

      {/* Heading */}
      <div className="main">
      <p className="collection-tag">DISCOVER</p>
      <h2 className="collection-title">Our Curated Collection</h2>
      <p className="collection-subtitle">
        Filter through 500+ handpicked properties to find your perfect retreat
      </p>

      {/* Search */}
      <div className="search-box">
        <input type="text" placeholder="Search by name" />
        <span><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg></span>
      </div>

      {/* Filters */}
      <div className="filters">
      
        <select>
          
          <option>All Countries</option>
          <option>India</option>
          <option>America</option>
          <option>China</option>
          <option>Usa</option>
          <option>Brazil</option>
        </select>
       
        <select>
         
          <option>All Destinations</option>
          </select>
        <select><option>All Types</option></select>
        <select><option>All Grades</option></select>
      </div>
      </div>

      {/* Card */}
      <div className="main1">
      <div className="collection-card">
        <div className="card-image">
          <p className="badge">Ultra Luxury</p>
          <span className="heart">
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-heart" viewBox="0 0 16 16">
  <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
</svg>
          </span>
          <img src="/photo-1602002418679-43121356bf41 (1).avif" alt=""/>
        </div>

        <div className="card-content">
          <p className="location">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">
  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>
  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>
</svg>
             MALDIVES</p>
          <h3>Soneva Fushi</h3>

          <p className="rating">★★★★★ <span>5-Star Luxury</span></p>

          <p className="desc">
            A barefoot luxury haven nestled in a UNESCO Biosphere Reserve, where
            pristine beaches meet jungle wilderness.
          </p>

          <div className="tags">
            <p>Private Beach Villas</p>
            <p>Star Gazing</p>
            <p>Organic Gardens</p>
            <p>Award-Winning Spa</p>
          </div>

          <p className="exclusive">✓ EXCLUSIVE MEMBER BENEFIT</p>
        </div>
      </div>
      </div>
      

    </section>
    </div>
    </div>
  )
}

export default Third