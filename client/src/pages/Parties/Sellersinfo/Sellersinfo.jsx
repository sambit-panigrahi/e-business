import React, { useEffect, useState } from "react";
import "./Sellersinfo.css";

const Sellersinfo = () => {

  const [sellersData, setSellersData] = useState([]);

  useEffect(() => {
    fetchSellers();
  }, []);

  const fetchSellers = async () => {
    try {

      const res = await fetch("http://localhost:5000/api/sellers");
      const data = await res.json();

      setSellersData(data);

    } catch (error) {
      console.log("Error fetching sellers:", error);
    }
  };

  return (
    <div className="sellers-container">

      <h2 className="page-title">Sellers Information</h2>

      <table className="sellers-table">

        <thead>
          <tr>
            <th>Seller Name</th>
            <th>Company</th>
            <th>Phone</th>
          </tr>
        </thead>

        <tbody>

          {sellersData.map((seller, index) => (
            <tr key={index}>
              <td>{seller.name}</td>
              <td>{seller.company}</td>
              <td>{seller.phone}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Sellersinfo;