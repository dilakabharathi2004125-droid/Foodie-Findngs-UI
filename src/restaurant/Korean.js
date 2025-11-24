import React from 'react'
import './Korean.css'

function Korean() {
  return (
    <div className='body1'>
    <div className='biryni'>
      <img src='/assets/ramen.jpg' className='biryaniimg'></img>
      <h3 className='biryaniheading'>Ramen</h3>
      <div className='p11'>
        <h3 className='p1'>₹180</h3>
        
      </div>
      <div className='bestsellerbiryani'>
        <h5 className='m'>BEST SELLER</h5>
      </div>
      
      <p className='desc'>Soy-infused clear broth paired with tender beef slices, nori, and hand-pulled noodles.</p>
      <button className='biryanibutton'>Order now</button>
       <div className='we'>
       <button className='biryanibutton2'>Add to cart</button>
       </div>
    
    </div>


    <div className='dosa'>
      <img src='/assets/easy tteokbokki.jpg' className='dosaimg'></img>
      <h3 className='dosaheading'>Tteokbokki</h3>
      <div className='p22'>
        <h3 className='p2'>₹210</h3>
        </div>
        
        <p className='desc2'>Soft rice cakes in spicy sauce topped with melted cheese for a creamy, comforting twist.</p>
        <button className='berbutton'>Order now</button>
        <div className='we'>
       <button className='berbutton2'>Add to cart</button>
       </div>
    </div>
       


    <div className='vadapov'>
      <img src='/assets/corndog.jpg' className='vadapovimg'></img>
      <h3 className='vadapovheading'>Corndog</h3>
      <div className='p33'>
        <h3 className='p3'>₹70</h3>
        
      </div>
      <div className='new'>
        <h5 className='b'>NEW!</h5>
      </div>
      <p className='desc3'>Crispy golden batter wrapped around a juicy sausage and perfectly crunchy.</p>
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

export default Korean
