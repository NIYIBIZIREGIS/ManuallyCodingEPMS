const express=require("express");
const router=express.Router();
const authMiddleware=require("../middleware/authMiddleware");
const employeeController= require("../controllers/employeeController");

//handling creation of employee
router.post("/",authMiddleware,employeeController.createEmployee);
//geting employees
router.get("/",authMiddleware,employeeController.getAllEmployee);
//handling update
router.put("/:id",authMiddleware,employeeController.updateEmployee);
//handling the deleetion of employee
router.delete("/:id",authMiddleware,employeeController.deleteEmployee);

module.exports=router;