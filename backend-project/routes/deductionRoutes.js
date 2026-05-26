const Deduction= require("../models/Deductions");
const express= require("express");
const router= express.Router();
const authMiddleware=require("../middleware/authMiddleware");
const deductionController=require("../controllers/deductionController");


router.post("/",authMiddleware,deductionController.createDeduction);
router.get("/",authMiddleware,deductionController.getAllDeductions);
router.put("/:id",authMiddleware,deductionController.updateDeduction);
router.delete("/:id",authMiddleware,deductionController.deleteDeduction);

module.exports= router;