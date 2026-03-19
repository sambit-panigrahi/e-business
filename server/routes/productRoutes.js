import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/", async (req, res) => {

  const product = new Product(req.body);
  const saved = await product.save();

  res.json(saved);

});

router.get("/", async (req, res) => {

  const products = await Product.find();
  res.json(products);

});

router.delete("/:id", async (req, res) => {

  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });

});

export default router;