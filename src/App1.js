import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Login from './fold/Login'
import Class from './fold/Class'
import Class2 from './fold/Class2'


function App1() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/class" element={<Class/>}/>
        <Route path="/class2" element={<Class2/>}/>
        
      </Routes>
    </Router>

  )
}

export default App1
