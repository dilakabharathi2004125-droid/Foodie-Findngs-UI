import React from 'react'
import './Dessert.css'

function Dessert() {
  return (
    <div className='body1'>
    <div className='biryan'>
      <img src='/assets/red.jpg' className='biryaniimg'></img>
      <h3 className='biryaniheading'>Red Velvet</h3>
      <div className='p11'>
        <h3 className='p1'>₹150</h3>
        
      </div>
      <div className='bestsellercake'>
        <h5 className='m'>BEST SELLER</h5>
      </div>
      
      <p className='desc'>A creamy blend of red velvet crumbs and ice cream topped with whipped cream</p>
      <button className='biryanibutton'>Order now</button>
       <div className='we'>
       <button className='biryanibutton2'>Add to cart</button>
       </div>
    
    </div>


    <div className='dosa'>
      <img src='/assets/bento.jpg' className='dosaimg'></img>
      <h3 className='dosaheading'>Bento Cakes</h3>
      <div className='p22'>
        <h3 className='p2'>₹380</h3>
        </div>
        
        <p className='desc2'>Rich chocolate sponge with smooth chocolate frosting—small in size, big on indulgence</p>
        <button className='berbutton'>Order now</button>
        <div className='we'>
       <button className='berbutton2'>Add to cart</button>
       </div>
    </div>
       


    <div className='vadapov'>
      <img src='/assets/cheesecake.jpg' className='vadapovimg'></img>
      <h3 className='vadapovheading'>Blueberry Cheesecake</h3>
      <div className='p33'>
        <h3 className='p3'>₹230</h3>
        
      </div>
     
      <p className='desc3'>Oven-baked cheesecake swirled with blueberry puree</p>
      <button className='biryanibutton'>Order now</button>
        <div className='we'>
       <button className='biryanibutton2'>Add to cart</button>
       </div>
    </div>


    <div className='empty'>

    </div>
    </div>  
  )
}

export default Dessert
