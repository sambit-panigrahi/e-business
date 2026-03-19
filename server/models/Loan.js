import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  customer: String,
  amount: Number,
  interest: Number,
  duration: Number,
  status: { type: String, default: "Pending" }
}, { timestamps: true });

export default mongoose.model("Loan", loanSchema);