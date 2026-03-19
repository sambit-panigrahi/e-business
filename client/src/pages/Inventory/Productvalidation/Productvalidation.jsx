import React, { useEffect, useState } from "react";
import "./Productvalidation.css";

function Productvalidation() {

  const [products,setProducts] = useState([]);

  useEffect(()=>{
    fetchProducts();
  },[]);

  const fetchProducts = async () =>{
    try{

      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();

      setProducts(data);

    }catch(error){
      console.log(error);
    }
  };

  return (
    <div className="validation-container">

      <h2 className="validation-title">Product Validation</h2>

      <div className="validation-table">
        <table>

          <thead>
            <tr>
              <th>Product</th>
              <th>Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product,index)=>(
              <tr key={index}>
                <td>{product.name}</td>
                <td>{product.stock}</td>
                <td>
                  <span className={product.stock < 10 ? "status low" : "status ok"}>
                    {product.stock < 10 ? "Low Stock" : "Valid"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default Productvalidation;