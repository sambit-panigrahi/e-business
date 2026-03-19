import mongoose from "mongoose";

const sellerSchema = new mongoose.Schema({
  name: String,
  company: String,
  phone: String,
  due: Number
}, { timestamps: true });

export default mongoose.model("Seller", sellerSchema);