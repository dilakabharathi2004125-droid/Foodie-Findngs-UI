import React from 'react'
import './Indian.css'

function Indian() {
  return (
    <div className='body1'>
    <div className='biryani'>
      <img src='/assets/Biryani.jpeg' className='biryaniimg'></img>
      <h3 className='biryaniheading'>Biryani</h3>
      <div className='p11'>
        <h3 className='p1'>₹250</h3>
        
      </div>
      <div className='bestsellerbiryani'>
        <h5 className='m'>BEST SELLER</h5>
      </div>
      
      <p className='desc'>Tempting delicacy,made with succulent,juicy mutton,marinated with ample of masala</p>
      <button className='biryanibutton'>Order now</button>
       <div className='we'>
       <button className='biryanibutton2'>Add to cart</button>
       </div>
    
    </div>


    <div className='dosa'>
      <img src='/assets/Dosha.jpeg' className='dosaimg'></img>
      <h3 className='dosaheading'>Dosa</h3>
      <div className='p22'>
        <h3 className='p2'>₹120</h3>
        </div>
        <div className='bestsellerdosa'>
        <h5 className='n'>BEST SELLER!</h5>
      </div>
        <p className='desc2'>Dosa with potato filling and chesse,served with groundnut chutney and aromatic tea</p>
        <button className='berbutton'>Order now</button>
        <div className='we'>
       <button className='berbutton2'>Add to cart</button>
       </div>
    </div>
       


    <div className='vadapov'>
      <img src='/assets/vadapav.jpeg' className='vadapovimg'></img>
      <h3 className='vadapovheading'>Vadapov</h3>
      <div className='p33'>
        <h3 className='p3'>₹60</h3>
        
      </div>
      <div className='new'>
        <h5 className='b'>NEW!</h5>
      </div>
      <p className='desc3'>Deep fried potato dumpling placed inside a bread bun served with mint chutney</p>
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

export default Indian
