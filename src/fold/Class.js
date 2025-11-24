import React from 'react'
import './Class.css'
import { Link }  from 'react-router-dom'


function Class() {
  return (
    <div>
      <h1>ENDLESS BATTLES</h1>

<label for="id">Enter name:</label>
<input type="text" id="id" placeholder="enter your name"></input><br></br>


<label for="io">Enter Email:</label>
<input type="text" id="io" placeholder="enter your email"></input><br></br>

<label for="i">Enter Contact number:</label>
<input type="number" id="i" placeholder="enter contact number"></input><br></br>
<label for="hg">Enter Age:</label>
<input type="number" id="hg" placeholder="enter your age"></input><br></br>
<label for="j">Select Outdoor Games:</label>
<select id="t" >
  <option value="Hockey">Hockey</option>
  <option value="Cricket">Cricket</option>
  <option value="Baseball">Baseball</option>
  <option value="Golf">Golf</option>
  <option value="Football">Football</option>

</select><br></br>
<label for="j">Select Indoor Games:</label>
<select id="j" >
  <option value="Chess">Chess</option>
  <option value="Carrom">Carrom</option>
  <option value="Table Tennis">Table Tennis</option>
  <option value="Badminton">Badminton</option>
  
</select>
<br></br>
<label for="p">About yourself:</label><br></br>
<textarea id="p" placeholder="Share about yourself"></textarea><br></br>

<Link to={("/class2")}>
      <button>Submit</button>
      
      </Link>



    </div>
  )
}

export default Class
