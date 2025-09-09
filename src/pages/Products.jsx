import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'

import { Link } from 'react-router-dom'

const Products = () => {

    const[products,setProducts] =useState([])

    useEffect(()=>{
     fetch("https://dummyjson.com/products")
     .then((res)=>res.json())
     .then((data)=>setProducts(data.products))
    },[])


  return (
    <div>
      <Navbar/>

      <div style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-around",
          padding:"30px",
          gap:"10px"
      }}>
        {
            products.map((ele)=>{
                return <Link
                   to={'/products/'+ele.id}
                style={{
                    height: "300px",
                    width: "200px",
                    border: "1px solid black",
                    padding: "10px",
                    display: "flex",
                    flexDirection:"column",
                    alignItems:"center"
                }}>
                    <img style={{ width: "100%", objectFit: "cover"}} src={ele.thumbnail} alt="" />
                    <h4>{ele.title}</h4>
                    <span>{ele.price}</span>
                </Link>
            })
        }
      </div>
    </div>
  )
}

export default Products
