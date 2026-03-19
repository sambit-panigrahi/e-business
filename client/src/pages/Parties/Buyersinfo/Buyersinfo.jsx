import React, { useEffect, useState } from "react";
import "./Buyersinfo.css";

const Buyersinfo = () => {

  const [buyersData, setBuyersData] = useState([]);

  useEffect(() => {
    fetchBuyers();
  }, []);

  const fetchBuyers = async () => {
    try {

      const res = await fetch("http://localhost:5000/api/customers");
      const data = await res.json();

      setBuyersData(data);

    } catch (error) {
      console.log("Error fetching buyers:", error);
    }
  };

  return (
    <div className="buyers-container">

      <h2 className="page-title">Buyers Information</h2>

      <table className="buyers-table">

        <thead>
          <tr>
            <th>Buyer Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Address</th>
          </tr>
        </thead>

        <tbody>

          {buyersData.map((buyer, index) => (
            <tr key={index}>
              <td>{buyer.name}</td>
              <td>{buyer.phone}</td>
              <td>{buyer.email}</td>
              <td>{buyer.address}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Buyersinfo;