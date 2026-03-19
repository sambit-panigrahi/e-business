import React, { useEffect, useState } from "react";
import "./LoanDetails.css";

const LoanDetails = () => {

  const [loans, setLoans] = useState([]);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {

      const res = await fetch("http://localhost:5000/api/loans");
      const data = await res.json();

      setLoans(data);

    } catch (error) {
      console.log("Error fetching loans:", error);
    }
  };

  return (
    <div className="loan-container">

      <h2 className="page-title">Loan Details</h2>

      <table className="loan-table">

        <thead>
          <tr>
            <th>Customer</th>
            <th>Amount</th>
            <th>Interest</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {loans.map((loan, index) => (
            <tr key={index}>
              <td>{loan.customer}</td>
              <td>₹{loan.amount}</td>
              <td>{loan.interest}%</td>
              <td>{loan.status}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default LoanDetails;