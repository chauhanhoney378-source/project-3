import  { useEffect, useState } from 'react'

const Highend = () => {
  let [high , sethigh] = useState([])

  let highapp = async () => {
    let response = await fetch("/Patek.json")
    //console.log(response)

    let data = await response.json()
    //console.log(data)
    sethigh(data)
  }

  useEffect(() => {
    highapp()
  } , [])


  return (
    <div>
        <h1>highhhh</h1>

        <section className="collection" id="collection">
        <div className="section-heading">
          <p>OUR MORE EXCLUSIVE COLLECTION</p>
          <h2>Luxury Timepieces</h2>
        </div>

        <div className="watch-grid">
          {high.map((element , index) => (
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
                <h5>{element.price}</h5>


                <button className='cart-btn'>ADD TO CART<span>+</span></button>


              </div>

            </div>
          ))}
        </div>
      </section>








      
    </div>
  )
}

export default Highend
