import React from 'react'
import './Icecream.css'

function Icecream() {
  return (
    <div className='body1'>
    <div className='birani'>
      <img src='/assets/pine.jpg' className='biryaniimg'></img>
      <h3 className='biryaniheading'>Pineapple</h3>
      <div className='p11'>
        <h3 className='p1'>₹180</h3>
        
      </div>
      
      <p className='desc'>A tropical scoop bursting with fresh pineapple sweetness and a creamy finish</p>
      <button className='biryanibutton'>Order now</button>
       <div className='we'>
       <button className='biryanibutton2'>Add to cart</button>
       </div>
    
    </div>


    <div className='dosa'>
      <img src='/assets/berry (2).jpg' className='dosaimg'></img>
      <h3 className='dosaheading'>Berry Magic</h3>
      <div className='p22'>
        <h3 className='p2'>₹210</h3>
        </div>
        
        <p className='desc2'>Creamy blend of mixed berries with a fruity, tangy pop in every bite</p>
        <button className='berbutton'>Order now</button>
        <div className='we'>
       <button className='berbutton2'>Add to cart</button>
       </div>
    </div>
       


    <div className='vadapov'>
      <img src='/assets/bar.jpg' className='vadapovimg'></img>
      <h3 className='vadapovheading'>Bar bites</h3>
      <div className='p33'>
        <h3 className='p3'>₹90</h3>
        
      </div>
      <div className='new'>
        <h5 className='b'>NEW!</h5>
      </div>
      <p className='desc3'>A rich, velvety chocolate ice cream coated in a smooth, crunchy chocolate shell</p>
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

export default Icecream
