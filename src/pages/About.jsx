import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'

const About = () => {

  const[first,setFirst] =useState(true);
  const[second,setSecond] =useState(true);
  const[third,setThird] =useState(true);





  useEffect(()=>{
      fetch("https://dummyjson.com/products")
console.log("hello world")
  },[])


console.log("rendering...")

  return (
    <div>
        <Navbar/>
      <h1>this is about page</h1>
      <div>
        <button onClick={()=>setFirst(!first)}>first</button>
        <button onClick={()=>setSecond(!second)}>second</button>
        <button onClick={()=>setThird(!third)}>third</button>
      </div>
    </div>
  )
}

export default About
