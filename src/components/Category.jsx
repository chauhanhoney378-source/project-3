
import { Link, Outlet } from 'react-router-dom'

const Category = () => {
  return (
    <div className="category-page">

      <section className="category-hero">
        <p className="category-subtitle">
          EXPLORE OUR WORLD
        </p>

        <h1>
          Watch <span>Collections</span>
        </h1>

        <p className="category-description">
          Discover timeless luxury and exceptional
          craftsmanship through our exclusive collections.
        </p>
      </section>

      <section className="category-section">

        <div className="category-heading">
          <p>OUR EXCLUSIVE RANGE</p>
          <h2>Choose Your Collection</h2>
        </div>

        <div className="category-grid">

          <Link to="coreluxury" className="category-card core-card">
            <div className="category-card-content">
              <span>01 / PREMIUM COLLECTION</span>
              <h2>CoreLuxury</h2>
              <p>
                Experience timeless elegance with
                iconic luxury watches.
              </p>
              <div className="category-explore">
                EXPLORE COLLECTION <span>→</span>
              </div>
            </div>
          </Link>

          <Link to="highend" className="category-card high-card">
            <div className="category-card-content">
              <span>02 / EXCLUSIVE COLLECTION</span>
              <h2>HighEnd</h2>
              <p>
                Discover extraordinary designs
                crafted for perfection.
              </p>
              <div className="category-explore">
                EXPLORE COLLECTION <span>→</span>
              </div>
            </div>
          </Link>

        </div>

      </section>

      <div className="category-outlet">
        <Outlet />
      </div>

    </div>
  )
}

export default Category

