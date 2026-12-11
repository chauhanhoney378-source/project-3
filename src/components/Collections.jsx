import {useState , useEffect} from 'react'
import { Link } from 'react-router-dom'

const Collections = () => {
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
    <div>
        <section className="collection" id="collection">
        <div className="section-heading">
          <p>OUR EXCLUSIVE COLLECTION</p>
          <h2>Luxury Timepieces</h2>
        </div>

        <div className="watch-grid">
          {data.map((element) => (
            <div className="watch-card" key={element.id}>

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
                <h5>{element.price}</h5>

                <Link to={`/Cart/${element.id}`}><button className="cart-btn">ADD TO CART <span>+</span></button></Link>


              </div>

            </div>
          ))}
        </div>
      </section>


      
    </div>
  )
}

export default Collections
