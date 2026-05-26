import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { FaBuilding, FaUsers, FaMoneyBillWave, FaFileAlt } from "react-icons/fa";

const cards = [
  { icon: FaBuilding, label: "Departments", desc: "Manage company departments and salary structures", color: "text-indigo-600", bg: "bg-indigo-100" },
  { icon: FaUsers, label: "Employees", desc: "Add and manage employee records", color: "text-indigo-600", bg: "bg-indigo-100" },
  { icon: FaMoneyBillWave, label: "Allowances & Deductions", desc: "Configure payroll adjustments", color: "text-indigo-600", bg: "bg-indigo-100" },
  { icon: FaFileAlt, label: "Reports", desc: "Generate monthly payroll reports", color: "text-indigo-600", bg: "bg-indigo-100" },
];

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ departments: "--", employees: "--", pending: "--", currentMonth: "--" });

  const token = localStorage.getItem("token");
  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const now = new Date();
  const currentMonth = months[now.getMonth()];
  const currentYear = now.getFullYear();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [deptRes, empRes, payRes] = await Promise.all([
          axios.get("http://localhost:5000/api/departments", { headers }),
          axios.get("http://localhost:5000/api/employees", { headers }),
          axios.get("http://localhost:5000/api/payments", { headers }),
        ]);
        const pendingCount = payRes.data.allPayments?.filter(p => p.paymentStatus === "Pending").length || 0;
        const currentMonthCount = payRes.data.allPayments?.filter(p => p.month === currentMonth && p.year === currentYear).length || 0;
        setStats({
          departments: deptRes.data.alldepartments?.length || 0,
          employees: empRes.data.employees?.length || 0,
          pending: pendingCount,
          currentMonth: currentMonthCount,
        });
      } catch (err) {
        console.error("Failed to load stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-indigo-800">Welcome back, {user?.username || "User"}!</h1>
        <p className="text-indigo-600 mt-1">Payroll Management System Dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600"><FaBuilding className="text-xl" /></div>
            <div>
              <div className="text-3xl font-bold text-indigo-800">{stats.departments}</div>
              <div className="text-sm text-indigo-600 mt-1">Departments</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600"><FaUsers className="text-xl" /></div>
            <div>
              <div className="text-3xl font-bold text-indigo-800">{stats.employees}</div>
              <div className="text-sm text-indigo-600 mt-1">Employees</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-3 rounded-lg text-amber-600"><FaMoneyBillWave className="text-xl" /></div>
            <div>
              <div className="text-3xl font-bold text-indigo-800">{stats.pending}</div>
              <div className="text-sm text-indigo-600 mt-1">Pending Payments</div>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-100 p-3 rounded-lg text-indigo-600"><FaFileAlt className="text-xl" /></div>
            <div>
              <div className="text-3xl font-bold text-indigo-800">{stats.currentMonth}</div>
              <div className="text-sm text-indigo-600 mt-1">{currentMonth} Payments</div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-indigo-800 mb-4">Quick Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {cards.map(({ icon: Icon, label, desc, color, bg }) => (
          <div key={label} className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5 flex items-start gap-4">
            <div className={`${bg} ${color} p-3 rounded-lg`}><Icon className="text-xl" /></div>
            <div>
              <h3 className="font-semibold text-indigo-700">{label}</h3>
              <p className="text-sm text-indigo-600 mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
