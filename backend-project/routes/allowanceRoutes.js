const Allowance= require("../models/Allowance");
const express= require("express");
const router= express.Router();
const authMiddleware=require("../middleware/authMiddleware");
const allowanceController=require("../controllers/allowanceController");


router.post("/",authMiddleware,allowanceController.createAllowance);
router.get("/",authMiddleware,allowanceController.getAllAllowance);
router.put("/:id",authMiddleware,allowanceController.updateAllowance);
router.delete("/:id",authMiddleware,allowanceController.deleteAllowance);

module.exports= router;