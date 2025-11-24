import React from 'react'
import './Homepage.css'
import { Link }  from 'react-router-dom'



function Homepage() {
  return (
    <div className='home'>
      
      <div className='h1'>
      <h3>Foodie Findings</h3>
      </div>
      <div className='h2'>
      <h4>Where Comfort Food Meets Culinary Innovation</h4>
      </div>
      <div  className='h3'>
      <h5>Lets start to order food</h5>
      </div>
      <div className='container'>
      <Link to={("/foodvariety")}>
      <button className='homebutton'>
        <h3 className='check'>Checkout Menu</h3></button>
      </Link>
      </div>
      
      <div className='animation1'>
      <img src='/assets/animation4.png' className='animation1img'></img>
      </div>
     

    </div>
  )
}

export default Homepage
