import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Indian from './restaurant/Indian'
import Foodvariety from './restaurant/Foodvariety'
import Homepage from './restaurant/Homepage'
import Korean from './restaurant/Korean'
import French from './restaurant/French'
import Dessert from './restaurant/Dessert'
import Icecream from './restaurant/Icecream'
import Navbar1 from './restaurant/Navbar'
import Footer from './restaurant/Footer'

function App2() {
  return (
    
        <Router>
          <Navbar1/>
            <Routes>
                <Route path="/" element={<Homepage/>}/>
                <Route path="/foodvariety" element={<Foodvariety/>}/>

                <Route path="/dessert" element={<Dessert/>}/>
                
                <Route path="/indian" element={<Indian/>}/>
                <Route path="/korean" element={<Korean/>}/>
                <Route path="/french" element={<French/>}/>
                <Route path="/icecream" element={<Icecream/>}/>


            </Routes>
            
        </Router>
      
    
  )
}

export default App2
