const Allowance = require("../models/Allowance");
const Employee = require("../models/Employee");

exports.createAllowance = async (req, res) => {
    const { allowanceName, Amount, description, employeeId } = req.body;
    const allowedBy = req.user.id;

    try {
        if (!allowanceName || !Amount || !description || !employeeId) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (Amount <= 0) {
            return res.status(400).json({ message: "Amount must be greater than 0" });
        }

        const employeeExist = await Employee.findById(employeeId);
        if (!employeeExist) {
            return res.status(400).json({ message: "Employee does not exist" });
        }

        const newAllowance = new Allowance({ allowanceName, Amount, description, allowedBy, employeeId });
        await newAllowance.save();
        const populatedAllowance = await Allowance.findById(newAllowance._id)
            .populate("employeeId", "employeeName phoneNumber position department")
            .populate("allowedBy", "username email");
        return res.status(201).json({ message: "Allowance created successfully", data: populatedAllowance });

    } catch (error) {
        console.error("Error while creating a new allowance", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

exports.getAllAllowance = async (req, res) => {
    try {
        const allAllowances = await Allowance.find()
            .sort({ createdAt: -1 })
            .populate("employeeId", "employeeName phoneNumber position department")
            .populate("allowedBy", "username email");
        return res.status(200).json({ message: "Allowances fetched successfully", allAllowances });
    } catch (error) {
        console.error("Error while fetching allowance", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

exports.updateAllowance = async (req, res) => {
    const { id } = req.params;
    const { allowanceName, Amount, description, employeeId } = req.body;

    try {
        if (!id) {
            return res.status(400).json({ message: "Allowance Id is required" });
        }

        const updateData = {};
        if (allowanceName !== undefined) updateData.allowanceName = allowanceName;
        if (Amount !== undefined) updateData.Amount = Amount;
        if (description !== undefined) updateData.description = description;
        if (employeeId !== undefined) updateData.employeeId = employeeId;

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({ message: "At least one field is required for update" });
        }

        if (updateData.employeeId !== undefined) {
            const employeeExists = await Employee.findById(updateData.employeeId);
            if (!employeeExists) return res.status(404).json({ message: "Employee does not exist" });
        }

        const updatedAllowance = await Allowance.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true
        });
        if (!updatedAllowance) return res.status(404).json({ message: "Allowance does not exist" });
        const populatedAllowance = await Allowance.findById(updatedAllowance._id)
            .populate("employeeId", "employeeName phoneNumber position department")
            .populate("allowedBy", "username email");
        return res.status(200).json({ message: "Allowance updated successfully", data: populatedAllowance });

    } catch (error) {
        console.error("Error while updating the allowance", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

exports.deleteAllowance = async (req, res) => {
    const { id } = req.params;
    try {
        if (!id) {
            return res.status(400).json({ message: "Allowance Id is required" });
        }

        const deletedAllowance = await Allowance.findByIdAndDelete(id);
        if (!deletedAllowance) return res.status(404).json({ message: "Allowance not found" });
        return res.status(200).json({ message: "Allowance deleted successfully", deletedAllowance });
    } catch (error) {
        console.error("Error while deleting allowance", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
