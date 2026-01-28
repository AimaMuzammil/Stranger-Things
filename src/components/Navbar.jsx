import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">STRANGER THINGS</div>

      <ul className="nav-links">
       <li>HOME</li>
        <li>Characters</li>
        <li>Upside down</li>
      </ul>
    </nav>
  )
}

export default Navbar
