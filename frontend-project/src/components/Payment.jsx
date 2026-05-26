import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "./Modal";
import Pagination from "./Pagination";
import { useToast } from "../context/ToastContext";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const BASE_URI = "http://localhost:5000/api/payments";
const EMPLOYEES_URI = "http://localhost:5000/api/employees";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const now = new Date();
const currentMonth = months[now.getMonth()];
const currentYear = now.getFullYear();
const years = [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];

const Payment = () => {
  const [payments, setPayments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ employeeId: "", month: currentMonth, year: currentYear, paymentDate: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const token = localStorage.getItem("token");
  const { toast } = useToast();

  const fetchPayments = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(BASE_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.allPayments) setPayments(response.data.allPayments);
      else setError("Failed to load payments");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load payments");
    } finally { setLoading(false); }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(EMPLOYEES_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.employees) setEmployees(response.data.employees);
    } catch (error) { console.error("Failed to fetch employees", error); }
  };

  const handleCreate = async () => {
    setSubmitting(true);
    try {
      const response = await axios.post(BASE_URI, formData, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.data) {
        await fetchPayments();
        setFormData({ employeeId: "", month: currentMonth, year: currentYear, paymentDate: "" });
        setShowForm(false);
        toast.success("Payment processed successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create payment");
    } finally { setSubmitting(false); }
  };

  const handleUpdate = async () => {
    setSubmitting(true);
    try {
      const updateData = {};
      if (formData.paymentStatus) updateData.paymentStatus = formData.paymentStatus;
      if (formData.paymentDate) updateData.paymentDate = formData.paymentDate;
      const response = await axios.put(`${BASE_URI}/${editId}`, updateData, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.data) {
        await fetchPayments();
        setFormData({ employeeId: "", month: currentMonth, year: currentYear, paymentDate: "" });
        setShowForm(false);
        setIsEditing(false);
        setEditId(null);
        toast.success("Payment updated successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update payment");
    } finally { setSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      const response = await axios.delete(`${BASE_URI}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.message) { await fetchPayments(); toast.success("Payment deleted"); }
    } catch (error) { toast.error(error.response?.data?.message || "Failed to delete"); }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => { e.preventDefault(); isEditing ? handleUpdate() : handleCreate(); };

  const handleEdit = (payment) => {
    setFormData({
      employeeId: payment.employeeId?._id || payment.employeeId,
      paymentStatus: payment.paymentStatus,
      paymentDate: payment.paymentDate?.split("T")[0] || ""
    });
    setIsEditing(true);
    setEditId(payment._id);
    setShowForm(true);
  };

  const openCreate = () => {
    setIsEditing(false);
    setEditId(null);
    setFormData({ employeeId: "", month: currentMonth, year: currentYear, paymentDate: "" });
    setShowForm(true);
  };

  const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleDateString() : "N/A";

  const getStatusBadge = (status) => {
    if (status === "Paid") return "bg-indigo-100 text-indigo-700";
    if (status === "Partial") return "bg-amber-100 text-amber-700";
    return "bg-red-100 text-red-700";
  };

  const totalPages = Math.ceil(payments.length / perPage);
  const paginatedPayments = payments.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { fetchPayments(); fetchEmployees(); }, []);

  useEffect(() => { setCurrentPage(1); }, [payments.length]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-indigo-800">Payment Management</h2>
        <button onClick={openCreate} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
          <FaPlus /> Process Payment
        </button>
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setIsEditing(false); }} title={isEditing ? "Update Payment" : "Process New Payment"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isEditing && (
            <>
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-1">Employee</label>
                <select name="employeeId" value={formData.employeeId} onChange={handleChange} required
                  className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                  <option value="">Select Employee</option>
                  {employees.map((emp) => (
                    <option key={emp._id} value={emp._id}>{emp.employeeName} - {emp.position} ({emp.department?.departmentName})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-1">Month</label>
                <select name="month" value={formData.month} onChange={handleChange} required
                  className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm bg-indigo-100 text-indigo-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                  <option value={currentMonth}>{currentMonth}</option>
                </select>
                <p className="text-xs text-indigo-600 mt-1">Current month only</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-1">Year</label>
                <select name="year" value={formData.year} onChange={handleChange} required
                  className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm bg-indigo-100 text-indigo-700 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                  <option value={currentYear}>{currentYear}</option>
                </select>
                <p className="text-xs text-indigo-600 mt-1">Current year only</p>
              </div>
            </>
          )}
          {isEditing && (
            <>
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-1">Payment Status</label>
                <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange} required
                  className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                  <option value="">Select Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-indigo-700 mb-1">Payment Date</label>
                <input type="date" name="paymentDate" value={formData.paymentDate} onChange={handleChange}
                  className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
              </div>
            </>
          )}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => { setShowForm(false); setIsEditing(false); }} className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 hover:bg-indigo-200 rounded-md transition-colors">Cancel</button>
            <button type="submit" disabled={submitting} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors disabled:opacity-50">
              {submitting ? "Processing..." : isEditing ? "Update Status" : "Process Payment"}
            </button>
          </div>
        </form>
      </Modal>

      {loading && <div className="text-center py-12 text-indigo-600">Loading payments...</div>}
      {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm mb-4">{error}</div>}

      {!loading && !error && (
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 overflow-x-auto">
          <table className="min-w-full divide-y divide-indigo-300">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Month</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Allowance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Deduction</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Net Salary</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-indigo-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-indigo-300">
              {paginatedPayments.map((payment) => (
                <tr key={payment._id} className="hover:bg-indigo-100 transition-colors">
                  <td className="px-6 py-4 text-sm text-indigo-800">
                    <div className="font-medium">{payment.employeeId?.employeeName || "N/A"}</div>
                    <div className="text-xs text-indigo-600">{payment.employeeId?.position}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{payment.month}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{payment.year}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600 font-medium">{payment.totalAllowance?.toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-sm text-indigo-600 font-medium">{payment.totalDeduction?.toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-sm font-bold text-indigo-800">{payment.netSalary?.toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(payment.paymentStatus)}`}>{payment.paymentStatus}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{formatDate(payment.paymentDate)}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(payment)} className="text-indigo-600 hover:text-indigo-600 transition-colors"><FaEdit className="inline" /></button>
                    <button onClick={() => handleDelete(payment._id)} className="text-indigo-600 hover:text-red-600 transition-colors"><FaTrash className="inline" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          {payments.length === 0 && <div className="text-center py-12 text-indigo-600 text-sm">No payments found.</div>}
        </div>
      )}
    </div>
  );
};

export default Payment;
