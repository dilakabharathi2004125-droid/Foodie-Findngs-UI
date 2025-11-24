import React from 'react'
import './Foodvariety.css'
import { Link }  from 'react-router-dom'


function Foodvariety() {
  return (
    

    <div className='food'>
      <h1 className='cuisines'>Cuisines</h1>

      <div className='indian'>
      <Link to={("/indian")}>
      <img src='/assets/indian.jpg' className='img1'></img>
      </Link> 
      <h3 className='heading1'>Indian</h3>
      </div>


      <div className='korean'>
      <Link to={("/korean")}>
      <img src='/assets/ccce302d-35b2-4f0b-8cb4-eb0a7e50e0cb.jpg' className='img2'></img>
      </Link>
      <h3 className='heading2'>Korean</h3>
      </div>
          
          
      <div className='french'>
      <Link to={("/french")}>
      <img src='/assets/Chicken Chasseur.jpg' className='img3'></img>
      </Link>
      <h3 className='heading3'>French</h3>
      </div>

      
     
      <h1 className='e'>Desserts</h1>
      
      <div className='desserts'>
      <Link to={("/dessert")}> 
      <img src='/assets/German Chocolate Cake.jpg' className='img4'></img>
      </Link>
      <h3 className='heading4'>Cakes</h3>
      </div>
      
      
      <div className='icecream'>
      <Link to={("/icecream")}>
      <img src='/assets/download (2).jpg' className='img5'></img>
      </Link>
      <h3 className='heading5'>Icecreams</h3>
      </div>


    </div>)}
    
  


export default Foodvariety
