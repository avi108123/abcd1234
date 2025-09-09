import React, { useState } from 'react'

const Switch = () => {

    // let flag = true;

    const[flag,setFlag] =useState(true)

    function handleSwitch(){
      if(flag){
         setFlag(false)
      }
      else{
        setFlag(true)
      }


      console.log(flag)
    }

    console.log("rendering..")

  return (
    <div 
    
    onClick={handleSwitch}
    
    style={{
        height:"100px",
        width:"200px",
        backgroundColor: flag ?"green":"red",
        borderRadius:"50px",
        display:"flex",
        padding:"3px",
        alignItems:"center",
        justifyContent:flag?"start":"end"
    }}>

        <div  style={{
            height:"94px",
            width:"94px",
            backgroundColor:"white",
            borderRadius:"50px",

        }}>
           

        </div>
      
    </div>
  )
}

export default Switch
