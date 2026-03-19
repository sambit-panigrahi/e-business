import express from "express";
import {addCustomer,getCustomers} from "../controllers/customerController.js";

const router=express.Router();


router.get("/",getCustomers);

export default router;