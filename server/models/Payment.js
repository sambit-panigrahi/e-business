import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  customer: String,
  amount: Number,
  method: String,
  date: Date
}, { timestamps: true });

export default mongoose.model("Payment", paymentSchema);