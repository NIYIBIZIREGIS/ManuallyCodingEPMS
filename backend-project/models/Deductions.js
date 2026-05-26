const mongoose = require("mongoose");
const deductionSchema = new mongoose.Schema({
    deductionName: {
        type: String,
        required: [true, "Deduction name is required"],
        trim: true
    },
    Amount: {
        type: Number,
        required: [true, "Amount is required"],
        min: [1, "Amount must be greater than 0"]
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true
    },
    deductedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: [true, "Employee is required"]
    }
}, { timestamps: true });

module.exports = mongoose.model("Deduction", deductionSchema);
