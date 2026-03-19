import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  balance: Number
}, { timestamps: true });

export default mongoose.model("Customer", customerSchema);