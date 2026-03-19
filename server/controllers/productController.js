import Product from "../models/Product.js";

// GET PRODUCTS
export const getProducts = async (req, res) => {
  try {

    let products = await Product.find();

    // If empty → add default data
    if (products.length === 0) {
      await Product.insertMany([
        { name: "Rice", category: "Food", price: 50, stock: 100 },
        { name: "Sugar", category: "Food", price: 40, stock: 20 },
        { name: "Oil", category: "Grocery", price: 120, stock: 5 }
      ]);

      products = await Product.find();
    }

    res.json(products);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ADD PRODUCT
export const addProduct = async (req, res) => {
  const newProduct = new Product(req.body);
  await newProduct.save();
  res.json(newProduct);
};


// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};