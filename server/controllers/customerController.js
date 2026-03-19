// Get all customers
export const getCustomers = async (req, res) => {
  try {

    const customers = [
      {
        name: "Binay Traders",
        phone: "9876543210",
        city: "Bhubaneswar",
        balance: 25000
      },
      {
        name: "Raj Enterprises",
        phone: "9123456780",
        city: "Cuttack",
        balance: 10000
      },
      {
        name: "Sahoo Wholesalers",
        phone: "9430001122",
        city: "Puri",
        balance: 15000
      }
    ];

    res.status(200).json(customers);

  } catch (error) {
    res.status(500).json({ message: "Error fetching customers" });
  }
};


// Add new customer
export const addCustomer = async (req, res) => {
  try {

    const newCustomer = req.body;

    console.log("New Customer Added:", newCustomer);

    res.status(201).json({
      message: "Customer added successfully",
      customer: newCustomer
    });

  } catch (error) {
    res.status(500).json({ message: "Error adding customer" });
  }
};