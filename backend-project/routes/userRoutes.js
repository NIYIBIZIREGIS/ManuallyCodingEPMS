const userController= require("../controllers/userController");
const express=require("express");
const authMiddleware=require("../middleware/authMiddleware");
const router=express.Router();

//handling routes
router.post("/register",userController.register);
router.post("/login",userController.login);
router.post("/forgot-password", userController.forgotPassword);
router.post("/reset-password", userController.resetPassword);
router.get("/",authMiddleware,userController.getAllUsers);

module.exports=router;