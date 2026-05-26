import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import axios from "axios";
import { FaBuilding, FaUsers, FaMoneyBillWave, FaFileAlt, FaShieldAlt, FaCloudUploadAlt } from "react-icons/fa";

const features = [
  { icon: FaBuilding, label: "Department Management", desc: "Organize departments with custom salary structures" },
  { icon: FaUsers, label: "Employee Records", desc: "Maintain complete employee profiles and histories" },
  { icon: FaMoneyBillWave, label: "Allowances & Deductions", desc: "Configure dynamic payroll adjustments" },
  { icon: FaFileAlt, label: "Monthly Reports", desc: "Generate detailed payroll reports with analytics" },
  { icon: FaShieldAlt, label: "Secure Access", desc: "Role-based authentication & data protection" },
  { icon: FaCloudUploadAlt, label: "Cloud Ready", desc: "Access your payroll system from anywhere" },
];

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      toast.success("User registered successfully");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 flex items-center justify-center p-4">
      <div className="flex w-full max-w-4xl min-h-[520px] rounded-2xl shadow-2xl overflow-hidden">
        <div className="hidden lg:flex flex-col w-1/2 bg-gradient-to-br from-indigo-600 to-indigo-800 p-10 text-white justify-between relative">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center text-lg font-bold">P</div>
              <div>
                <h2 className="text-xl font-bold">Payroll MS</h2>
                <p className="text-indigo-200 text-xs">Management System</p>
              </div>
            </div>
            <p className="text-indigo-100 leading-relaxed text-sm mb-8">
              Join thousands of organizations using Payroll MS to simplify payroll 
              management, reduce errors, and save time on administrative tasks.
            </p>
          </div>
          <div className="space-y-5">
            {features.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="text-sm" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{label}</p>
                  <p className="text-xs text-indigo-200 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-indigo-300 mt-6">&copy; 2026 Payroll MS. All rights reserved.</p>
        </div>

        <div className="w-full lg:w-1/2 bg-white p-10 flex flex-col justify-center">
          <div className="lg:hidden text-center mb-6">
            <h1 className="text-2xl font-bold text-indigo-800">Payroll MS</h1>
            <p className="text-sm text-indigo-600 mt-1">Create an account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-sm mx-auto w-full">
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Username</label>
              <input type="text" name="username" value={form.username} onChange={handleChange} required
                className="w-full px-3 py-2.5 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required
                className="w-full px-3 py-2.5 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange} required
                className="w-full px-3 py-2.5 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50">
              {loading ? "Registering..." : "Create Account"}
            </button>
            <p className="text-center text-sm text-indigo-600">
              Already have an account? <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-medium">Sign In</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
