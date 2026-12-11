import React from 'react'

const About = () => {
  return (
    <div>
        <section className="about" id="about">
        <div className="about-content">
          <p className="about-subtitle">OUR STORY</p>
          <h2>Where Time Meets Elegance</h2>

          <p>
            We beLinkeve a luxury watch is more than just
            an accessory. It is a symbol of passion,
            craftsmanship and timeless sophistication.
          </p>

          <p>
            Our collection brings together iconic designs,
            exceptional quaLinkty and the finest expressions
            of modern luxury.
          </p>

          <a to="/collection" className="about-btn">
            Discover More
          </a>
        </div>

        {/* About Image Cards Space */}
        <div className="about-images">
          <div className="about-image-card">
            <img
              src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49"
              alt="Luxury watch"
            />
          </div>

          <div className="about-image-card">
            <img
              src="https://images.unsplash.com/photo-1524805444758-089113d48a6d"
              alt="Premium timepiece"
            />
          </div>
        </div>
      </section>
      
    </div>
  )
}

export default About
