import React from 'react'
import { Link }  from 'react-router-dom'

function Login() {
  return (
    <div>
      <h1>Login</h1>
      
      <Link to={("/class")}>
      <img src='/assets/gadget.jpg' className='g'></img>
      
      </Link>
       

    </div>
  )
}


 

export default Login
