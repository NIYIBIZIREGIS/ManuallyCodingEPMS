const Payment = require("../models/Payment");
const Employee = require("../models/Employee");
const Allowance = require("../models/Allowance");
const Deduction = require("../models/Deductions");

// Create Payment
exports.createPayment = async (req, res) => {
    const { employeeId, month, year, paymentDate } = req.body;
    
    try {
        if (!employeeId) return res.status(400).json({ message: "Employee Id is required" });
        if (!month) return res.status(400).json({ message: "Payment Month is required" });
        if (!year) return res.status(400).json({ message: "Payment Year is required" });

        const employeeExists = await Employee.findById(employeeId)
            .populate("department", "departmentName grossSalary");

        if (!employeeExists) return res.status(404).json({ message: "Employee does not exist" });

        const grossSalary = employeeExists.department.grossSalary;

        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
        const monthIndex = monthNames.indexOf(month);

        const startDate = new Date(year, monthIndex, 1);
        const endDate = new Date(year, monthIndex + 1, 0, 23, 59, 59);

        const allowances = await Allowance.find({
            employeeId: employeeId,
            createdAt: { $gte: startDate, $lte: endDate }
        });
        const totalAllowance = allowances.reduce((sum, allowance) => sum + allowance.Amount, 0);

        const deductions = await Deduction.find({
            employeeId: employeeId,
            createdAt: { $gte: startDate, $lte: endDate }
        });
        const totalDeduction = deductions.reduce((sum, deduction) => sum + deduction.Amount, 0);

        if (totalDeduction > grossSalary) {
            return res.status(400).json({
                message: `Total deductions (${totalDeduction}) cannot exceed gross salary (${grossSalary})`
            });
        }

        const netSalary = grossSalary + totalAllowance - totalDeduction;

        const paymentExist = await Payment.findOne({
            employeeId: employeeId,
            month: month,
            year: year
        });

        if (paymentExist) {
            return res.status(400).json({ message: "Payment for this employee already exists for this month" });
        }

        const newPayment = new Payment({
            employeeId: employeeId,
            paymentDate: paymentDate || new Date(),
            paymentStatus: "Pending",
            totalAllowance: totalAllowance,
            totalDeduction: totalDeduction,
            netSalary: netSalary,
            month: month,
            year: year
        });

        await newPayment.save();

        const populatedPayment = await Payment.findById(newPayment._id)
            .populate({
                path: "employeeId",
                populate: {
                    path: "department",
                    select: "departmentName grossSalary"
                }
            });

        return res.status(201).json({ message: "Payment created successfully", data: populatedPayment });

    } catch (error) {
        console.error("Error while creating a new payment", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Get all payments
exports.getAllPayments = async (req, res) => {
    try {
        const allPayments = await Payment.find()
            .sort({ createdAt: -1 })
            .populate({
                path: "employeeId",
                select: "employeeName phoneNumber position",
                populate: {
                    path: "department",
                    select: "departmentName grossSalary"
                }
            });
        return res.status(200).json({ message: "Payments fetched successfully", allPayments });
    } catch (error) {
        console.error("Error while fetching all payments", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Get single payment by ID
exports.getPaymentById = async (req, res) => {
    const { id } = req.params;

    try {
        if (!id) {
            return res.status(400).json({ message: "Payment ID is required" });
        }

        const payment = await Payment.findById(id)
            .populate({
                path: "employeeId",
                select: "employeeName phoneNumber position",
                populate: {
                    path: "department",
                    select: "departmentName grossSalary"
                }
            });

        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }

        return res.status(200).json({
            message: "Payment fetched successfully",
            data: payment
        });

    } catch (error) {
        console.error("Error while fetching payment by ID:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Update payment
exports.updatePayment = async (req, res) => {
    const { id } = req.params;
    const { paymentStatus, paymentDate } = req.body;  // ✅ FIXED: req.body, not reeq

    try {
        if (!id) return res.status(400).json({ message: "Payment ID is required" });  // ✅ FIXED: res, not ress

        const existingPayment = await Payment.findById(id);
        if (!existingPayment) return res.status(404).json({ message: "Payment not found" });

        const updateData = {};
        if (paymentStatus !== undefined) updateData.paymentStatus = paymentStatus;
        if (paymentDate !== undefined) updateData.paymentDate = paymentDate;

        // ✅ FIXED: Check if updateData has any fields
        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "At least one field must be provided for update" });
        }

        const updatedPayment = await Payment.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        // ✅ FIXED: Use findById, not find with paymentId
        const populatedPayment = await Payment.findById(updatedPayment._id)
            .populate({
                path: "employeeId",
                select: "employeeName phoneNumber position",
                populate: {
                    path: "department",
                    select: "departmentName grossSalary"
                }
            });

        return res.status(200).json({ message: "Payment updated successfully", data: populatedPayment });

    } catch (error) {
        console.error("Error while updating the payment", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Delete payment
exports.deletePayment = async (req, res) => {
    const { id } = req.params;

    try {
        if (!id) return res.status(400).json({ message: "Payment ID is required" });

        const paymentToDelete = await Payment.findByIdAndDelete(id);

        if (!paymentToDelete) {
            return res.status(404).json({ message: "Payment not found" });
        }

        return res.status(200).json({ message: "Payment deleted successfully", data: paymentToDelete });

    } catch (error) {
        console.error("Error while deleting payment", error);  // ✅ FIXED: error, not errror
        return res.status(500).json({ message: "Internal server error" });  // ✅ FIXED: message, not messge
    }
};