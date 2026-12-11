
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  const [data, setData] = useState([])

  const app = async () => {
      let response = await fetch("data.json")
      //console.log(response)

      let data = await response.json()
      //console.log(data)
      setData(data)
  }

  useEffect(() => {
    app()
  }, [])

  return (
    <div className="website">
      {/* Hero Section */}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-subtitle">TIMELESS LUXURY</p>
          <h1>Elegance That <br /> Defines Time.</h1>
          <p>
            Discover the art of luxury with our exclusive
            collection of premium watches.
          </p>
          <a to="/collection" className="hero-btn">
            Explore Collection
          </a>
        </div>
      </section>

      {/* Collection Section*/}

      <section className="collection" id="collection">
        <div className="section-heading">
          <p>OUR EXCLUSIVE COLLECTION</p>
          <h2>Luxury Timepieces</h2>
        </div>

        <div className="watch-grid">
          {data.map((element , index) => (
            <div className="watch-card" key={index}>

              <div className="watch-image">
                <img
                  src={element.image}
                  alt={element.name}
                />
              </div>

              <div className="watch-info">
                <h2>{element.name}</h2>
                <h4>{element.model}</h4>
                <p>{element.description}</p>
                <h5>{element.tagLinkne}</h5>

              </div>

            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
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

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="footer-content">

          <div className="footer-brand">
            <h2>ÉLORÉ<span>TIME</span></h2>
            <p>
              Defining luxury, one second at a time.
              Discover timeless elegance with us.
            </p>
          </div>

          <div className="footer-Linknks">
            <h3>Quick Linknks</h3>
            <a to="/home">Home</a>
            <a to="/collection">Collection</a>
            <a to="/about">About Us</a>
            <a to="/contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>Email: info@luxetime.com</p>
            <p>Phone: +91 9876543210</p>
            <p>LONDON</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 ÉLORÉTIME. All Rights Reserved.</p>
        </div>
      </footer>

    </div>
  )
}

export default Home

