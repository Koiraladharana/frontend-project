import { useEffect, useState } from "react";
import "./products.css";

export default function Card() {
  const [cart, setCart] = useState([]);
  const [products, setProducts]= useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
  }
  function removeFromCart(product) {
    const updateCart = cart.filter((item) => item.id !== product.id);
    setCart(updateCart);
  }

  async function productFetch() {
    try {
      const response = await fetch("https://fakestoreapi.com/users");
      if(!response.ok){
        throw new Error(await response.text())
      }
      const data = await response.json();
      console.log(data)
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() =>{
    productFetch();
  }, []);

  return (
    <>
    <h1>Total Cart Product:{cart.length}</h1>
    <div className="cardDiv">
      {products.map((product) => {
        const isInCart = cart.some((item) => item.id === product.id);
        return (
          <div className="main-card" key={product.id}>
            <div className="imageDiv">
              <img src={product.image} alt="fe" />
            </div>
            <div className="title"> {product.title}</div>
            <div className="commonCss">
              <span>Category:</span> {product.category}
            </div>
            <div className="commonCss">
              <span>Price:</span> {product.price}
            </div>
            {/* <div>Description: {props.describe}</div> */}
            <div className="rating">
              <div className="commonCss">
                <span>Rate:</span> {product.rating.rate}
              </div>
              <div className="commonCss">
                <span>count:</span> {product.rating.count}
              </div>
            </div>
            <div className="btn-div">
              <button className="btn">See More</button>
              {!isInCart && (
                <button className="btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              )}
              {isInCart && (
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(product)}
                >
                  Remove From Cart
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
    </>
  );
}
