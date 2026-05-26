import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const ForgotPassword = () => {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetToken, setResetToken] = useState(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState("verify");
  const { toast } = useToast();

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5000/api/auth/forgot-password", { username });
      setResetToken(response.data.resetToken);
      setStep("reset");
      toast.success("User verified. Enter your new password.");
    } catch (err) {
      toast.error(err.response?.data?.message || "User not found");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/reset-password", { token: resetToken, newPassword });
      toast.success("Password reset successfully. Please login.");
      setStep("done");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-indigo-100 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-sm border border-indigo-300 w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-indigo-800">Payroll MS</h1>
          <p className="text-sm text-indigo-600 mt-1">Reset your password</p>
        </div>

        {step === "verify" && (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Username</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required
                className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter your username" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50">
              {loading ? "Verifying..." : "Verify Username"}
            </button>
            <p className="text-center text-sm text-indigo-600">
              Remember your password? <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-medium">Sign In</Link>
            </p>
          </form>
        )}

        {step === "reset" && (
          <form onSubmit={handleReset} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">New Password</label>
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required
                className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Enter new password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-indigo-700 mb-1">Confirm Password</label>
              <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required
                className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Confirm new password" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50">
              {loading ? "Resetting..." : "Reset Password"}
            </button>
            <p className="text-center text-sm text-indigo-600">
              Remember your password? <Link to="/" className="text-indigo-600 hover:text-indigo-700 font-medium">Sign In</Link>
            </p>
          </form>
        )}

        {step === "done" && (
          <div className="text-center space-y-4">
            <div className="text-lg font-semibold text-indigo-800">Password Reset Complete!</div>
            <Link to="/"
              className="inline-block w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md text-sm font-medium transition-colors text-center">
              Go to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
