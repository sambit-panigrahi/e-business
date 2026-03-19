import Payment from "../models/Payment.js";

// GET all payments
export const getPayments = async (req, res) => {
  try {

    let payments = await Payment.find();

    // 👉 Insert default data if empty
    if (payments.length === 0) {
      const defaultPayments = [
        {
          customer: "Binay Traders",
          amount: 25000,
          method: "Online",
          date: new Date("2026-03-01")
        },
        {
          customer: "Raj Enterprises",
          amount: 10000,
          method: "Offline",
          date: new Date("2026-03-03")
        },
        {
          customer: "Sahoo Wholesalers",
          amount: 15000,
          method: "Online",
          date: new Date("2026-03-05")
        }
      ];

      await Payment.insertMany(defaultPayments);
      payments = await Payment.find();
    }

    res.status(200).json(payments);

  } catch (error) {
    res.status(500).json({ message: "Error fetching payments" });
  }
};


// ADD payment
export const addPayment = async (req, res) => {
  try {

    const newPayment = new Payment(req.body);
    await newPayment.save();

    res.status(201).json(newPayment);

  } catch (error) {
    res.status(500).json({ message: "Error adding payment" });
  }
};


// DELETE payment
export const deletePayment = async (req, res) => {
  try {

    await Payment.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Payment deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: "Error deleting payment" });
  }
};