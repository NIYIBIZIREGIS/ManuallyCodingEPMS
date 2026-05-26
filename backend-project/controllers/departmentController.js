const Department=require('../models/Department');


//creating the department
exports.createdepartment= async(req,res)=>{
    const {departmentName,departmentCode,grossSalary}= req.body;
     try{
        //validating the required field
        if(!departmentCode || !departmentName || !grossSalary){
            return res.status(409).json({message:"Department code, name and gross salary are required "});
        }
//checking the existance of the department by department code
const department= await Department.findOne({departmentCode});
if (department) return res.status(409).json({message:"Departmetn Already exist"});

const newdepartment= new Department({departmentCode, departmentName,grossSalary});
await newdepartment.save(); 
return res.status(201).json({message:"Department created successfully", department: newdepartment});
     }catch(error){
        return res.status(500).json({message:"Error creating the department"});
     }
};


//fecthing all departments
exports.getAllDepartments= async(req,res)=>{
    try{
        const alldepartments= await Department.find();
        return res.status(200).json({message:"Departement fetched successfully",alldepartments})
    }catch(error){
        return res.status(500).json({message :" Error while fecthing the departments",error});
    }
};

//handling the deletion
exports.deletedepartment= async(req,res)=>{
    const {id}= req.params;
    try {
           //finding the department by id 
    const departmentToDelete= await Department.findByIdAndDelete(id);
    if(!departmentToDelete){
        return res.status(404).json({message:"Department not found"});
    }      
    return res.status(200).json({message:"Department deleted successfully"});
    } catch (error) {
        return res.status(500).json({message:"Failed to delete department",error});
    }
  
};

//handling the department update
exports.updatedepartment=async(req,res)=>{
    const {id}=req.params;
    const {departmentCode,departmentName,grossSalary}=req.body;

    //handling the error
    try{
   if(!departmentCode) return res.status(405).json({message:"departmentCode is required "});
   if(!departmentName) return res.status(405).json({message:"Departemnt Name is required"});
   if(grossSalary === undefined || grossSalary === "") return res.status(405).json({message:"Gross Salary is required"});

   const updatedDepartment=await  Department.findByIdAndUpdate(id,
    {departmentCode,departmentName,grossSalary},
    {new:true, runValidators: true}
   );

   return res.status(200).json({message:"Department updated successfully",updatedDepartment});
    } catch(error){
        console.error(error);
        return res.status(405).json({message:"Updating department failed"});
    }
};