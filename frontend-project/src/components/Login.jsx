import { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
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

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", form);
      login(response.data.user, response.data.token);
      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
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
              A complete payroll management solution designed to streamline salary processing, 
              employee tracking, and financial reporting for modern organizations.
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
            <p className="text-sm text-indigo-600 mt-1">Sign in to your account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4 max-w-sm mx-auto w-full">
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Username</label>
              <input name="username" value={form.username} type="text" onChange={handleChange} required
                className="w-full px-3 py-2.5 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Password</label>
              <input name="password" value={form.password} type="password" onChange={handleChange} required
                className="w-full px-3 py-2.5 border border-indigo-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50">
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <div className="text-center space-y-1.5">
              <p className="text-sm text-indigo-600">
                Don't have an account? <Link to="/register" className="text-indigo-600 hover:text-indigo-700 font-medium">Register</Link>
              </p>
              <p className="text-sm">
                <Link to="/forgot-password" className="text-indigo-600 hover:text-indigo-600">Forgot Password?</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
