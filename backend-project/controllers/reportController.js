// controllers/reportController.js
const Payment = require("../models/Payment");
const Employee = require("../models/Employee");

// Generate monthly payroll report
exports.getMonthlyPayrollReport = async (req, res) => {
    const { month, year } = req.query;

    try {
        // Validate input
        if (!month || !year) {
            return res.status(400).json({ 
                message: "Month and year are required" 
            });
        }

        // Fetch all payments for the specified month/year
        const payments = await Payment.find({ month, year })
            .populate({
                path: "employeeId",
                populate: {
                    path: "department",
                    select: "departmentName grossSalary"
                }
            });

        if (payments.length === 0) {
            return res.status(404).json({ 
                message: `No payments found for ${month} ${year}` 
            });
        }

        // Format the report data
        const report = payments.map(payment => ({
            employeeName: payment.employeeId?.employeeName || "",
            position: payment.employeeId?.position || "",
            department: payment.employeeId?.department?.departmentName || "",
            grossSalary: payment.employeeId?.department?.grossSalary || 0,
            totalAllowance: payment.totalAllowance || 0,
            totalDeduction: payment.totalDeduction || 0,
            netSalary: payment.netSalary || 0,
            paymentStatus: payment.paymentStatus,
            paymentDate: payment.paymentDate
        }));

        // Calculate summary
        const summary = {
            totalEmployees: report.length,
            totalAllowances: report.reduce((sum, emp) => sum + emp.totalAllowance, 0),
            totalDeductions: report.reduce((sum, emp) => sum + emp.totalDeduction, 0),
            totalNetSalary: report.reduce((sum, emp) => sum + emp.netSalary, 0)
        };

        return res.status(200).json({
            message: `Payroll report for ${month} ${year}`,
            month,
            year,
            summary,
            employees: report
        });

    } catch (error) {
        console.error("Error generating report:", error);
        return res.status(500).json({ 
            message: "Error generating payroll report", 
            error: error.message 
        });
    }
};

// Get available months with payments
exports.getAvailableReportMonths = async (req, res) => {
    try {
        const payments = await Payment.find().select("month year").sort({ year: -1, month: -1 });
        
        const uniqueMonths = [];
        const seen = new Set();
        
        payments.forEach(payment => {
            const key = `${payment.month}-${payment.year}`;
            if (!seen.has(key)) {
                seen.add(key);
                uniqueMonths.push({ month: payment.month, year: payment.year });
            }
        });
        
        return res.status(200).json({ months: uniqueMonths });
    } catch (error) {
        console.error("Error fetching available months:", error);
        return res.status(500).json({ message: "Error fetching available months" });
    }
};