const mongoose = require("mongoose");
const employeeSchema = new mongoose.Schema({
    employeeName: {
        type: String,
        required: [true, "Employee name is required"],
        trim: true
    },
    phoneNumber: {
        type: String,
        required: [true, "Phone number is required"],
        unique: true,
        trim: true
    },
    position: {
        type: String,
        required: [true, "Position is required"],
        trim: true
    },
    hiredate: {
        type: Date,
        default: Date.now
    },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Department",
        required: [true, "Department is required"]
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);
