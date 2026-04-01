import { useEffect, useState } from "react";
import "./api.css";

export function Formpage() {
  let initialForm = {
    title: "",
    price: "",
    category: "",
    description: "",
    image: "",
  };
  const [formValue, setValue] = useState(initialForm);
  const [formError, setError] = useState({
    titleError: "",
    priceError: "",
    categoryError: "",
    descError: "",
    imgError: "",
  });
  const [products, setProducts] = useState([]);

  async function productsFetch() {
    try {
      const response = await fetch("https://fakestoreapi.com/products", {
        method: "POST",
        body: JSON.stringify(),
        headers: { "context-type": "application/json" },
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    productsFetch();
  }, []);

  function onSubmit() {
    if (!formValue.title) {
      setError((prev) => ({ ...prev, titleError: "Please enter your title" }));
    }
    //    if(!formValue.title.endsWith(".com")){
    //     setError({...formError,titleError:"title should end with .com"})
    //    }
    if (!formValue.price) {
      setError((prev) => ({ ...prev, priceError: "Please enter price" }));
    }
    if (!formValue.description) {
      setError((prev) => ({
        ...prev,
        descError: "Please enter product description.",
      }));
    }
    if (!formValue.category) {
      setError((prev) => ({
        ...prev,
        categoryError: "Please enter product category.",
      }));
    }
    if (!formValue.image) {
      setError((prev) => ({
        ...prev,
        imgError: "Please enter product Image.",
      }));
    }
    console.log(formValue);
  }
  console.log(formError)
  
  return (
    <div className="mainDiv">
      <div className="flexDiv">
        <label htmlFor="title">
          Title:{" "}
          <input
            name="title"
            type="text"
            onChange={(e) => {
              setValue({ ...formValue, title: e.target.value });
            }}
          />
        </label>
        <div className="errorDiv">{formError.titleError}</div>
      </div>

      <div className="flexDiv">
        <label>
          Price:{" "}
          <input
            type="number"
            onChange={(e) => {
              setValue({ ...formValue, price: e.target.value });
            }}
          />
        </label>
        <div className="errorDiv">{formError.priceError}</div>
      </div>

      <div className="flexDiv">
        <label>
          Description:{" "}
          <textarea
            onChange={(e) => {
              setValue({ ...formValue, description: e.target.value });
            }}
          />
        </label>
        <div className="errorDiv">{formError.descError}</div>
      </div>

      <div className="flexDiv">
        <label>
          category:{" "}
          <input
            type="text"
            onChange={(e) => {
              setValue({ ...formValue, category: e.target.value });
            }}
          />
        </label>
        <div className="errorDiv">{formError.categoryError}</div>
      </div>

      <div className="flexDiv">
        <label>
          Image{" "}
          <input
            type="file"
            onChange={(e) => {
              setValue({ ...formValue, image: e.target.value });
            }}
          />
        </label>
        <div className="errorDiv">{formError.imgError}</div>
      </div>

      <div className="formBtn">
        <button onClick={onSubmit}>Submit</button>
      </div>
    </div>
  );
}
