import { Route, Routes } from "react-router-dom";
import Button from "./Button";
import Card from "./Card";
import Counter from "./Counter";

import products from "./data";
import Switch from "./Switch";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";

function App() {
 
  return (
    <div>


    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/products/:id" element={<ProductDetail/>}/>

    </Routes>



   
    </div>
  );
}

export default App;
