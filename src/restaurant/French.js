import React from 'react'
import './French.css'

function French() {
  return (
    <div className='body1'>
    <div className='biryai'>
      <img src='/assets/download (6).jpg' className='biryaniimg'></img>
      <h3 className='biryaniheading'>Pasta</h3>
      <div className='p11'>
        <h3 className='p1'>₹380</h3>
        
      </div>
      <div className='bestsellerpasta'>
        <h5 className='m'>BEST SELLER</h5>
      </div>
      
      <p className='desc'>Layers of pasta, rich marinara, and melted mozzarella baked to golden perfection</p>
      <button className='biryanibutton'>Order now</button>
       <div className='we'>
       <button className='biryanibutton2'>Add to cart</button>
       </div>
    
    </div>


    <div className='dosa'>
      <img src='/assets/cros.jpg' className='dosaimg'></img>
      <h3 className='dosaheading'>Croissant</h3>
      <div className='p22'>
        <h3 className='p2'>₹225</h3>
        </div>
       
        <p className='desc2'>Crisp layers wrapped around savoury melted cheese for a perfect creamy bite</p>
        <button className='berbutton'>Order now</button>
        <div className='we'>
       <button className='berbutton2'>Add to cart</button>
       </div>
    </div>
       


    <div className='vadapov'>
      <img src='/assets/pancake.jpg' className='vadapovimg'></img>
      <h3 className='vadapovheading'>Toast</h3>
      <div className='p33'>
        <h3 className='p3'>₹160</h3>
        
      </div>
      <div className='newtoast'>
        <h5 className='b'>NEW!</h5>
      </div>
      <p className='desc3'>Thick toast topped with melted cheese for a rich, savoury finish</p>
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

export default French
