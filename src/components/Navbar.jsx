import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div>
        {/* Navbar */}
        <nav className="navbar">
        <h2 className="logo">ÉLORÉ<span>TIME</span></h2>
        <ul className="nav-Links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/collection">Collection</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/category">category</Link></li>
        </ul>
      </nav>

      
    </div>
  )
}

export default Navbar
