import React from 'react'
import Child from './Child'

function Parent() {
    const f1=()=>alert("button is clicked")
    const f2=()=>alert("button is cl")
  return (
    <div>
        <Child Name="Dilaka" Reg={953422104024} button={f1} button1={f2}/>
      
    </div>
  )
}

export default Parent
