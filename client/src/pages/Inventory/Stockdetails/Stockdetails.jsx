import React,{useState,useEffect} from "react";
import "./Stockdetails.css";
import {LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts";

function Stockdetails(){

  const [products,setProducts] = useState([]);

  useEffect(()=>{
    fetchProducts();
  },[]);

  const fetchProducts = async()=>{
    const res = await fetch("http://localhost:5000/api/products");
    const data = await res.json();
    setProducts(data);
  }

  const totalStock = products.reduce((sum,p)=>sum + p.stock,0);

  return(

    <div className="stock-container">

      <h2 className="page-title">Stock Details</h2>

      <div className="summary-section">

        <div className="summary-card">
          <h4>Total Products</h4>
          <p>{products.length}</p>
        </div>

        <div className="summary-card">
          <h4>Available Stock</h4>
          <p>{totalStock}</p>
        </div>

        <div className="summary-card">
          <h4>Low Stock</h4>
          <p>{products.filter(p=>p.stock < 10).length}</p>
        </div>

      </div>

      <div className="table-box">

        <h3>Product List</h3>

        <table>

          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p,index)=>(
              <tr key={index}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  )
}

export default Stockdetails