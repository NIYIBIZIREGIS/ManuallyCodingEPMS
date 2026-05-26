const express=require("express");
const router= express.Router();
const departmentController=require("../controllers/departmentController");
const authMiddleware= require("../middleware/authMiddleware");
//handling creation
router.post("/",authMiddleware,departmentController.createdepartment);

//handling  fetch
router.get("/",authMiddleware,departmentController.getAllDepartments);

//handling deletion of the department
router.delete("/:id",authMiddleware,departmentController.deletedepartment);

//handling department update
router.put("/:id",authMiddleware, departmentController.updatedepartment);
module.exports=router;