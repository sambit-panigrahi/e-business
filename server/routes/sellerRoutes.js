import express from "express";
import { getSellers, addSeller } from "../controllers/sellerController.js";

const router = express.Router();

router.get("/", getSellers);
router.post("/", addSeller);

export default router;