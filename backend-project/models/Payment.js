const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    paymentDate: {
        type: Date,
        default: Date.now,
        validate: {
            validator: function (value) {
                const today = new Date();
                const inputDate = new Date(value);
                return (
                    inputDate.getFullYear() === today.getFullYear() &&
                    inputDate.getMonth() === today.getMonth() &&
                    inputDate.getDate() === today.getDate()
                );
            },
            message: "Payment date must be today's date only"
        }
    },
    paymentStatus: {
        type: String,
        enum: ['Paid', 'Partial', 'Pending'],
        default: 'Pending'
    },
    employeeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
        required: [true, "Employee is required"]
    },
    totalAllowance: {
        type: Number,
        required: true,
        default: 0
    },
    totalDeduction: {
        type: Number,
        required: true,
        default: 0
    },
    netSalary: {
        type: Number,
        required: true
    },
    month: {
        type: String,
        required: [true, "Month is required"]
    },
    year: {
        type: Number,
        required: [true, "Year is required"]
    }
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);
