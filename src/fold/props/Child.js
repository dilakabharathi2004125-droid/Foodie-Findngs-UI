import React from 'react'

function Child(props) {
  return (
    <div>
        <h1>Name:{props.Name}</h1>
        <h2>Reg no:{props.Reg }</h2>
        <button onClick={props.button}>click here</button>
        <button onClick={props.button1}>click heree</button>
      
    </div>
  )
}

export default Child
