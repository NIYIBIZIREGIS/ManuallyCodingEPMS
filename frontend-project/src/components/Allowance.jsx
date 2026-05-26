import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "./Modal";
import Pagination from "./Pagination";
import { useToast } from "../context/ToastContext";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const BASE_URI = "http://localhost:5000/api/allowances";
const EMPLOYEES_URI = "http://localhost:5000/api/employees";

const Allowance = () => {
  const [allowances, setAllowances] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ allowanceName: "", Amount: "", description: "", employeeId: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const token = localStorage.getItem("token");
  const { toast } = useToast();

  const fetchAllowances = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(BASE_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.allAllowances) setAllowances(response.data.allAllowances);
      else setError("Failed to load allowances");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load allowances");
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(EMPLOYEES_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.employees) setEmployees(response.data.employees);
    } catch (error) {
      console.error("Failed to fetch employees", error);
    }
  };

  const handleCreate = async () => {
    setSubmitting(true);
    try {
      const response = await axios.post(BASE_URI, formData, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.data) {
        await fetchAllowances();
        setFormData({ allowanceName: "", Amount: "", description: "", employeeId: "" });
        setShowForm(false);
        toast.success("Allowance created successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create allowance");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async () => {
    setSubmitting(true);
    try {
      const response = await axios.put(`${BASE_URI}/${editId}`, formData, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.data) {
        await fetchAllowances();
        setFormData({ allowanceName: "", Amount: "", description: "", employeeId: "" });
        setShowForm(false);
        setIsEditing(false);
        setEditId(null);
        toast.success("Allowance updated successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update allowance");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this allowance?")) return;
    try {
      const response = await axios.delete(`${BASE_URI}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.message) {
        await fetchAllowances();
        toast.success("Allowance deleted");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete allowance");
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    isEditing ? handleUpdate() : handleCreate();
  };

  const handleEdit = (allow) => {
    setFormData({
      allowanceName: allow.allowanceName,
      Amount: allow.Amount,
      description: allow.description,
      employeeId: allow.employeeId?._id || allow.employeeId
    });
    setIsEditing(true);
    setEditId(allow._id);
    setShowForm(true);
  };

  const openCreate = () => {
    setIsEditing(false);
    setEditId(null);
    setFormData({ allowanceName: "", Amount: "", description: "", employeeId: "" });
    setShowForm(true);
  };

  const totalPages = Math.ceil(allowances.length / perPage);
  const paginatedAllowances = allowances.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { fetchAllowances(); fetchEmployees(); }, []);

  useEffect(() => { setCurrentPage(1); }, [allowances.length]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-indigo-800">Allowance Management</h2>
        <button onClick={openCreate} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
          <FaPlus /> New Allowance
        </button>
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setIsEditing(false); }} title={isEditing ? "Edit Allowance" : "Add New Allowance"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Allowance Name</label>
            <input type="text" name="allowanceName" value={formData.allowanceName} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Amount (RWF)</label>
            <input type="number" name="Amount" value={formData.Amount} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Description</label>
            <input type="text" name="description" value={formData.description} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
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
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => { setShowForm(false); setIsEditing(false); }} className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 hover:bg-indigo-200 rounded-md transition-colors">Cancel</button>
            <button type="submit" disabled={submitting} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors disabled:opacity-50">
              {submitting ? "Saving..." : isEditing ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </Modal>

      {loading && <div className="text-center py-12 text-indigo-600">Loading allowances...</div>}
      {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm mb-4">{error}</div>}

      {!loading && !error && (
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 overflow-x-auto">
          <table className="min-w-full divide-y divide-indigo-300">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Allowed By</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-indigo-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-indigo-300">
              {paginatedAllowances.map((allow) => (
                <tr key={allow._id} className="hover:bg-indigo-100 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-indigo-800">{allow.allowanceName}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{allow.Amount?.toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{allow.description}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{allow.employeeId?.employeeName || "N/A"}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{allow.allowedBy?.username || allow.allowedBy?.email || "N/A"}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(allow)} className="text-indigo-600 hover:text-indigo-600 transition-colors"><FaEdit className="inline" /></button>
                    <button onClick={() => handleDelete(allow._id)} className="text-indigo-600 hover:text-red-600 transition-colors"><FaTrash className="inline" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          {allowances.length === 0 && <div className="text-center py-12 text-indigo-600 text-sm">No allowances found.</div>}
        </div>
      )}
    </div>
  );
};

export default Allowance;
