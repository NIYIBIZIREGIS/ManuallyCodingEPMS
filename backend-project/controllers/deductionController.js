const Deduction = require("../models/Deductions");
const Employee=require("../models/Employee");
const User= require("../models/User");

//handling creation of deduction
exports.createDeduction=async(req,res)=>{
    const {deductionName,Amount,description,employeeId}=req.body;
    const deductedBy = req.user.id;

    try{

//checking for empty fields
if(!deductionName || !Amount || !description ||!employeeId){
    return res.status(400).json({message:"All fields are required"});
}

//checking if employee exists
const employeeExist= await Employee.findById(employeeId)
.populate("department");
if(!employeeExist){
    return res.status(400).json({message:"Employee does not exist"});

}
//checking if the deduction is lessthan grossSalary
const grossSalary= employeeExist.department.grossSalary;
if(Amount<=0) return res.status(400).json({message:"Amount must be greather than 0"})
if (Amount >grossSalary) {
    return res.status(400).json({message:"Amount to deduct must be less than grossSalary"})
}
//creating new deduction
const newDeduction= new Deduction({deductionName,Amount,description,deductedBy,employeeId});
await newDeduction.save();
const populatedDeduction= await Deduction.findById(newDeduction._id)
.populate("employeeId","employeeName phoneNumber position department")
.populate("deductedBy","username email");
return res.status(201).json({message:"Deduction created successfully",data:populatedDeduction});
    } catch(error){
        console.error("Error while creating a new deduction");
        return res.status(500).json({message:"Internal server error"});
    }
};

//getting all deductions
exports.getAllDeductions= async(req,res)=>{

  try {
    const allDeductions= await Deduction.find()
    .sort({ createdAt: -1})
    .populate("employeeId","employeeName phoneNumber position department")
    .populate("deductedBy","username email");
    return res.status(200).json({message:"Deductions fetched successfully",allDeductions});
  } catch (error) {
    console.error("Error while fetching deduction",error);
    return res.status(500).json({message:"Internal server error"});
  }

};

//Updating an deduction
exports.updateDeduction= async(req,res)=>{
    const {id}= req.params;
    const {deductionName,Amount,description,deductedBy,employeeId}=req.body;
    try {
       
if(!id){
            return res.status(400).json({message:"Deduction Id is required"});
    }


//dynamic update data
const updateData={};
if(deductionName !==undefined) updateData.deductionName=deductionName;
if(Amount !==undefined) updateData.Amount=Amount;
if(description !==undefined) updateData.description=description;
if(deductedBy !==undefined) updateData.deductedBy=deductedBy;
if(employeeId !==undefined) updateData.employeeId=employeeId;

if(Object.keys(updateData).length ==0){
    return res.status(400).json({message:"At least one field is required for update "});
}
if(updateData.deductedBy !==undefined){
    
const deductedByExists= await User.findById(updateData.deductedBy);
if (!deductedByExists) {
    return res.status(400).json({message:"User does not exist in users"})
}   
}

let targetEmployee;
if(updateData.employeeId !==undefined){
    targetEmployee = await Employee.findById(updateData.employeeId).populate("department");
    if(!targetEmployee) return res.status(404).json({message:"Employee does not exist"});
} else {
    const existingDeduction = await Deduction.findById(id).populate({path:"employeeId", populate:"department"});
    if(existingDeduction) {
        targetEmployee = existingDeduction.employeeId;
    }
}
//checking if amount is lessathan grossSalary
if(updateData.Amount !==undefined && targetEmployee){
    const grossSalary= targetEmployee.department?.grossSalary;
    if(Amount<=0) return res.status(400).json({message:"Amount must be greather than 0"});
    if(grossSalary && Amount >grossSalary) {
        return res.status(400).json({message:"Amount to deduct must be less than grossSalary"});
    }
}

//Now updating the deduction
const updatedDeduction= await Deduction.findByIdAndUpdate(id,updateData,{
    new:true,
    runValidators:true
});
if(!updatedDeduction) return res.status(404).json({message:"Deduction does not exist"});
const populatedDeduction= await Deduction.findById(updatedDeduction._id)
.populate("employeeId","employeeName phoneNumber position department")
.populate("deductedBy","username email");
return res.status(200).json({message:"Deduction updated successfully",data:populatedDeduction});

    } catch (error) {
        console.error("Error while updating the deduction",error);
        return res.status(500).json({message:"Internal server error "});
    }
};

//deleting the deduction

exports.deleteDeduction=async(req,res)=>{

const {id}=req.params;
try {
    if(!id){
        return res.status(400).json({message:"Deduction Id is required"});
    }

    const deletedDeduction= await Deduction.findByIdAndDelete(id);
    if(!deletedDeduction) return res.status(404).json({message:"Deduction not found"});
    return res.status(200).json({message:"Deduction deleted successfully", deletedDeduction});
} catch (error) {
    console.error ("Error while deleting deduction",error);
    return res.status(500).json({message:"Internal server error"});
}
};