import Seller from "../models/Seller.js";

// GET
export const getSellers = async (req, res) => {
  try {

    let sellers = await Seller.find();

    if (sellers.length === 0) {
      await Seller.insertMany([
        {
          name: "Asutosh Suppliers",
          company: "Asutosh Pvt Ltd",
          phone: "9871112233",
          due: 40000
        },
        {
          name: "Maa Durga Traders",
          company: "Durga Group",
          phone: "9090909090",
          due: 15000
        },
        {
          name: "Krishna Distributors",
          company: "Krishna Pvt Ltd",
          phone: "9888887777",
          due: 22000
        }
      ]);

      sellers = await Seller.find();
    }

    res.json(sellers);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ADD
export const addSeller = async (req, res) => {
  const newSeller = new Seller(req.body);
  await newSeller.save();
  res.json(newSeller);
};


// DELETE
export const deleteSeller = async (req, res) => {
  await Seller.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};


// UPDATE
export const updateSeller = async (req, res) => {
  const updated = await Seller.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};