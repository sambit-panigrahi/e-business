// GET all payments
export const getPayments = async (req, res) => {
  try {

    const payments = [
      {
        id: 1,
        name: "Binay Traders",
        type: "Received",
        amount: 25000,
        date: "2026-03-01"
      },
      {
        id: 2,
        name: "Raj Enterprises",
        type: "Sent",
        amount: 10000,
        date: "2026-03-03"
      },
      {
        id: 3,
        name: "Sahoo Wholesalers",
        type: "Received",
        amount: 15000,
        date: "2026-03-05"
      }
    ];

    res.status(200).json(payments);

  } catch (error) {
    res.status(500).json({ message: "Error fetching payments" });
  }
};


// ADD payment
export const addPayment = async (req, res) => {
  try {

    const newPayment = req.body;

    res.status(201).json({
      message: "Payment added successfully",
      data: newPayment
    });

  } catch (error) {
    res.status(500).json({ message: "Error adding payment" });
  }
};


// DELETE payment
export const deletePayment = async (req, res) => {
  try {

    const { id } = req.params;

    res.status(200).json({
      message: `Payment ${id} deleted successfully`
    });

  } catch (error) {
    res.status(500).json({ message: "Error deleting payment" });
  }
};