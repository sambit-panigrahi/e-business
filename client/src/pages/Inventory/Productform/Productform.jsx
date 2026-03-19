import React, { useState } from "react";
import "./Productform.css";

function Productform() {

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const res = await fetch("http://localhost:5000/api/products",{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
      });

      const data = await res.json();

      if(res.ok){
        alert("Product Added Successfully");
      }else{
        alert(data.message);
      }

    }catch(error){
      alert("Server error");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Add New Product</h2>

      <form onSubmit={handleSubmit} className="product-form">

        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <input
            type="text"
            name="category"
            placeholder="Enter category"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Price</label>
          <input
            type="number"
            name="price"
            placeholder="Enter price"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Stock Quantity</label>
          <input
            type="number"
            name="stock"
            placeholder="Enter stock quantity"
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Product
        </button>

      </form>
    </div>
  );
}

export default Productform;