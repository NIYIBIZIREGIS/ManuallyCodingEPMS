const mongoose = require("mongoose");
const departmentSchema = new mongoose.Schema({
    departmentCode: {
        type: String,
        unique: true,
        required: [true, "Department code is required"],
        trim: true
    },
    departmentName: {
        type: String,
        required: [true, "Department name is required"],
        trim: true
    },
    grossSalary: {
        type: Number,
        required: [true, "Gross salary is required"],
        min: [0, "Gross salary must be positive"]
    }
},
    { timestamps: true });

module.exports = mongoose.model("Department", departmentSchema);
