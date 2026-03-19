// GET all loans
export const getLoans = async (req, res) => {
  try {

    const loans = [
      {
        id: 1,
        lender: "State Bank",
        amount: 200000,
        interest: "8%",
        dueDate: "2026-12-01"
      },
      {
        id: 2,
        lender: "HDFC Bank",
        amount: 150000,
        interest: "9%",
        dueDate: "2027-03-15"
      },
      {
        id: 3,
        lender: "ICICI Bank",
        amount: 100000,
        interest: "7.5%",
        dueDate: "2026-09-20"
      }
    ];

    res.status(200).json(loans);

  } catch (error) {
    res.status(500).json({ message: "Error fetching loans" });
  }
};


// ADD loan
export const addLoan = async (req, res) => {
  try {

    const newLoan = req.body;

    res.status(201).json({
      message: "Loan added successfully",
      data: newLoan
    });

  } catch (error) {
    res.status(500).json({ message: "Error adding loan" });
  }
};


// DELETE loan
export const deleteLoan = async (req, res) => {
  try {

    const { id } = req.params;

    res.status(200).json({
      message: `Loan ${id} deleted successfully`
    });

  } catch (error) {
    res.status(500).json({ message: "Error deleting loan" });
  }
};