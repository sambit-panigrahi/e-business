import Customer from "../models/Customer.js";

// GET
export const getCustomers = async (req, res) => {
  try {
    let customers = await Customer.find();

    if (customers.length === 0) {
      await Customer.insertMany([
        {
          name: "Binay Traders",
          phone: "9876543210",
          email: "binay@gmail.com",
          address: "Bhubaneswar",
          balance: 25000
        },
        {
          name: "Raj Enterprises",
          phone: "9123456780",
          email: "raj@gmail.com",
          address: "Cuttack",
          balance: 10000
        },
        {
          name: "Sahoo Wholesalers",
          phone: "9430001122",
          email: "sahoo@gmail.com",
          address: "Puri",
          balance: 15000
        }
      ]);

      customers = await Customer.find();
    }

    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD
export const addCustomer = async (req, res) => {
  const newCustomer = new Customer(req.body);
  await newCustomer.save();
  res.json(newCustomer);
};

// DELETE
export const deleteCustomer = async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};

// UPDATE
export const updateCustomer = async (req, res) => {
  const updated = await Customer.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};