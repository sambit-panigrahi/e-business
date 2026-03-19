

// GET all loans
import Loan from "../models/Loan.js";

export const getLoans = async (req, res) => {
  try {

    let loans = await Loan.find();

    if (loans.length === 0) {
      const defaultLoans = [
        {
          customer: "State Bank",
          amount: 200000,
          interest: 8,
          duration: 12,
          status: "Pending"
        },
        {
          customer: "HDFC Bank",
          amount: 150000,
          interest: 9,
          duration: 10,
          status: "Approved"
        },
        {
          customer: "ICICI Bank",
          amount: 100000,
          interest: 7.5,
          duration: 8,
          status: "Pending"
        }
      ];

      await Loan.insertMany(defaultLoans);

      loans = await Loan.find(); // fetch again after insert
    }

    res.status(200).json(loans);

  } catch (error) {
    res.status(500).json({ message: "Error fetching loans" });
  }
};

// ADD loan
export const addLoan = async (req, res) => {
  try {
    const newLoan = new Loan(req.body);
    await newLoan.save();

    res.status(201).json(newLoan);
  } catch (error) {
    res.status(500).json({ message: "Error adding loan" });
  }
};

// DELETE loan
export const deleteLoan = async (req, res) => {
  try {
    await Loan.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Loan deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting loan" });
  }
};