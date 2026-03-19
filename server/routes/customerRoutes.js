import express from "express";
import {
  getCustomers,
  addCustomer,
  deleteCustomer,
  updateCustomer
} from "../controllers/customerController.js";

const router = express.Router();

router.get("/", getCustomers);
router.post("/", addCustomer);
router.delete("/:id", deleteCustomer);
router.put("/:id", updateCustomer);

export default router;