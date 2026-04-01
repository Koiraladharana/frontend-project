import React, { useState } from "react";
import { Formpage } from "./compoents/layouts/Api";
import { Display } from "./compoents/layouts/Card";
import Form from "./compoents/layouts/Form";
import Card from "./compoents/layouts/Products";
import Product from "./compoents/layouts/Products";


export default function App(){
  const [page, setpage] = useState("product");

  return ( <React.StrictMode>
  <>
  {/* <div className="productDetail">This is Product List Page</div> */}
  {/* <Product /> */}
  {/* <Form /> */}
  {/* <Api /> */}
  {/* <Card /> */}
  {/* <Formpage /> */}

  <div>
  <button onClick={()=> setpage("product")}>Product</button>
  <button onClick={()=> setpage("form")}>Form</button>
  <button onClick={()=> setpage("card")}>Card</button>
  </div>

  {page === "product" && <Product />}
  {page === "form" && <Form />}
  {page === "card" && <Card />}

  </>
  </React.StrictMode>);
}
