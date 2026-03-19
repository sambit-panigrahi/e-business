import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  quantity: Number,
  supplier: String
}, { timestamps: true });

export default mongoose.model("Product", productSchema);