import React, { useEffect, useState } from "react";
import "./Payments.css";

const Payments = () => {

  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {

      const res = await fetch("http://localhost:5000/api/payments");
      const data = await res.json();

      setPayments(data);

    } catch (error) {
      console.log("Error fetching payments:", error);
    }
  };

  return (
    <div className="payments-container">

      <h2 className="page-title">Payments</h2>

      <table className="payments-table">

        <thead>
          <tr>
            <th>Customer</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>

          {payments.map((payment, index) => (
            <tr key={index}>
              <td>{payment.customer}</td>
              <td>₹{payment.amount}</td>
              <td>{payment.method}</td>
              <td>{payment.date}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Payments;