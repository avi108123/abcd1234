import React from 'react'
import products from '../data';
import { useParams } from 'react-router-dom';

const ProductDetail = () => {

    const { id } = useParams();
    const product = products.find((item) => item.id === parseInt(id));

  return (
    <div style={{
        padding: "20px",
        textAlign: "center",
    }}>
     <img src={product.thumbnail} alt="" />
     <h4>{product.title}</h4>
     <span>{product.price}</span>
     <p>{product.description}</p>
    </div>
  )
}

export default ProductDetail
