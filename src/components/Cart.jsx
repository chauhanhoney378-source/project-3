import  { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

let Cart = () => {
  let { id } = useParams()
  //console.log(id)

  let [watchesdata, setWatchesdata] = useState([])
  let [selectedwatch, setSelectedWatch] = useState(null)

  let selection = async () => {
      let response = await fetch('/data.json')
      let data = await response.json()
      setWatchesdata(data)
  }

  useEffect(() => {
    selection()
  }, [])

  useEffect(() => {
    if (watchesdata.length > 0) {
      let found = watchesdata.filter((element) => element.id === Number(id))
      setSelectedWatch(found[0] || null)
    }
  }, [watchesdata, id])

  return (
    <div className="website">

      <section className="collection cart-section">

        <div className="section-heading">
          <p>YOUR EXCLUSIVE SELECTION</p>
          <h2>Selected Timepiece</h2>
        </div>

        {selectedwatch ? (

          <div className="watch-card cart-card">

            <div className="watch-image cart-image">
              <img
                src={selectedwatch.image}
                alt={selectedwatch.name}
              />
            </div>

            <div className="watch-info">

              <h2>{selectedwatch.name}</h2>

              <h4>{selectedwatch.model}</h4>

              <p>{selectedwatch.description}</p>

              <h5>{selectedwatch.tagline}</h5>

              <h5>{selectedwatch.price}</h5>

              <Link to="/collection" className="cart-btn">
                CONTINUE SHOPPING <span>+</span>
              </Link>

            </div>

          </div>

        ) : (
          <p className="cart-loading">
            Loading your selected timepiece...
          </p>
        )}

      </section>

    </div>
  )
}

export default Cart