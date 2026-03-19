import express from "express";
import {
  getSellers,
  addSeller,
  deleteSeller,
  updateSeller
} from "../controllers/sellerController.js";

const router = express.Router();

router.get("/", getSellers);
router.post("/", addSeller);
router.delete("/:id", deleteSeller);
router.put("/:id", updateSeller);

export default router;