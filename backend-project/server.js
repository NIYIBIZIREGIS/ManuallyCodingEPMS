const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const app = express();
const connectDB=require("./config/db");

// Loading environment variable
dotenv.config();
//initializing the databse connection 
connectDB();
// Middleware
app.use(cors({
  origin:'http://localhost:5173'
}));
app.use(express.json()); // Don't forget this to parse JSON bodies

// Importing routes
const userRoutes = require("./routes/userRoutes");
const departmentRoutes= require("./routes/departmentRoutes");
const employeeRoutes=require("./routes/employeeRoutes");
const allowanceRoutes=require("./routes/allowanceRoutes");
const deductionRoutes=require("./routes/deductionRoutes");
const paymentRoutes=require("./routes/paymentRoutes");
const reportRoutes=require("./routes/reportRoutes");


// Routes
app.use("/api/auth", userRoutes);
app.use("/api/departments",departmentRoutes);
app.use("/api/employees",employeeRoutes);
app.use("/api/allowances",allowanceRoutes);
app.use("/api/deductions",deductionRoutes);
app.use("/api/payments",paymentRoutes);
app.use("/api/reports",reportRoutes);
// Basic route for testing
app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

// Listening to the port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});