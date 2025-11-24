import React from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div className='io'>
      <Link to="/">
      <img src='/assets/logo2.png' className='logo'></img>
      </Link>
      <ul className='ul'>
        <li><Link to="/">Home</Link></li> 
      <li><Link to="/Foodvariety">Food</Link></li> 
      <li><Link to="/Indian">India</Link></li>
      <li><Link to="/Korean">Korean</Link></li> 
      <li><Link to="/French">French</Link></li> 
      <li><Link to="/Dessert">Dessert</Link></li> 
      <li><Link to="/Icecream">Icecream</Link></li> 


      </ul>
      
      
    </div>
  )
}

export default Navbar
