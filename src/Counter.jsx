import React, { useState } from 'react'

const Counter = () => {
    // let count =0;

          const [count,setCount]  =     useState(0);


    const decCounter = ()=>{
      setCount(count-1);
    
       
    }

    const incCounter=()=>{
      setCount(count+1)
    
    }



    console.log("rendering...")

  return (
    <div style={{display:"flex",gap:"13px"}}>
        <button onClick={decCounter}>-</button>
        <span>{count}</span>
        <button onClick={incCounter}>+</button>
      
    </div>
  )
}

export default Counter
