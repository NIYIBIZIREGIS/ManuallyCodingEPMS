const Employee = require("../models/Employee");
const Department = require("../models/Department");
const { validatePhoneNumber } = require("../utils/validators");

exports.createEmployee = async (req, res) => {
    const { employeeName, phoneNumber, position, departmentId } = req.body;
    const createdBy = req.user.id;

    try {
        if (!employeeName) return res.status(400).json({ message: "Employee name is required" });
        if (!phoneNumber) return res.status(400).json({ message: "Employee phone number is required" });
        if (!position) return res.status(400).json({ message: "Employee position is required" });
        if (!departmentId) return res.status(400).json({ message: "Employee department is required" });

        const phoneCheck = validatePhoneNumber(phoneNumber);
        if (!phoneCheck.valid) {
            return res.status(400).json({ message: phoneCheck.message });
        }

        const department = await Department.findById(departmentId);
        if (!department) return res.status(404).json({ message: "Department not found" });

        const existingEmployee = await Employee.findOne({
            $or: [
                { employeeName: employeeName },
                { phoneNumber: phoneNumber }
            ]
        });

        if (existingEmployee) {
            if (existingEmployee.employeeName === employeeName) {
                return res.status(409).json({ message: "Employee with this name already exists" });
            }
            if (existingEmployee.phoneNumber === phoneNumber) {
                return res.status(409).json({ message: "Employee with this phone number already exists" });
            }
        }

        const newEmployee = new Employee({
            employeeName,
            phoneNumber,
            position,
            department: department._id,
            createdBy
        });

        await newEmployee.save();

        const populatedEmployee = await Employee.findById(newEmployee._id)
            .populate('department', 'departmentCode departmentName')
            .populate('createdBy', 'username email');

        return res.status(201).json({
            message: "Employee created successfully",
            employee: populatedEmployee
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error while creating new employee", error: error.message });
    }
};

exports.getAllEmployee = async (req, res) => {
    try {
        const allemployees = await Employee.find()
            .populate('department', 'departmentName departmentCode')
            .populate('createdBy', 'username email');
        return res.status(200).json({ message: "Employees fetched successfully", employees: allemployees });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error while fetching employees", error: error.message });
    }
};

exports.updateEmployee = async (req, res) => {
    const { id } = req.params;
    const { employeeName, phoneNumber, position, departmentId } = req.body;

    try {
        const existingEmployee = await Employee.findById(id);
        if (!existingEmployee) {
            return res.status(404).json({ message: "Employee not found" });
        }

        if (phoneNumber) {
            const phoneCheck = validatePhoneNumber(phoneNumber);
            if (!phoneCheck.valid) {
                return res.status(400).json({ message: phoneCheck.message });
            }
        }

        if (departmentId) {
            const department = await Department.findById(departmentId);
            if (!department) {
                return res.status(404).json({ message: "Department not found" });
            }
        }

        if (employeeName || phoneNumber) {
            const duplicateCheck = await Employee.findOne({
                $and: [
                    { _id: { $ne: id } },
                    {
                        $or: [
                            ...(employeeName ? [{ employeeName }] : []),
                            ...(phoneNumber ? [{ phoneNumber }] : [])
                        ]
                    }
                ]
            });

            if (duplicateCheck) {
                if (duplicateCheck.employeeName === employeeName) {
                    return res.status(409).json({ message: "Another employee with this name already exists" });
                }
                if (duplicateCheck.phoneNumber === phoneNumber) {
                    return res.status(409).json({ message: "Another employee with this phone number already exists" });
                }
            }
        }

        const updateData = {};
        if (employeeName) updateData.employeeName = employeeName;
        if (phoneNumber) updateData.phoneNumber = phoneNumber;
        if (position) updateData.position = position;
        if (departmentId) updateData.department = departmentId;

        const updatedEmployee = await Employee.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        ).populate('department', 'departmentName departmentCode');

        return res.status(200).json({
            message: "Employee updated successfully",
            employee: updatedEmployee
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error while updating employee", error: error.message });
    }
};

exports.deleteEmployee = async (req, res) => {
    const { id } = req.params;

    try {
        const employeeToDelete = await Employee.findByIdAndDelete(id);

        if (!employeeToDelete) {
            return res.status(404).json({ message: "Employee not found" });
        }

        return res.status(200).json({
            message: "Employee deleted successfully",
            employee: employeeToDelete
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Error while deleting employee", error: error.message });
    }
};
