const mongoose = require("mongoose");
const allowanceSchema = new mongoose.Schema({
    allowanceName: {
        type: String,
        required: [true, "Allowance name is required"],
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
    allowedBy: {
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

module.exports = mongoose.model("Allowance", allowanceSchema);
