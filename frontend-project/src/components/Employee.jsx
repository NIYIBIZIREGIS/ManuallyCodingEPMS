import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "./Modal";
import Pagination from "./Pagination";
import { useToast } from "../context/ToastContext";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const BASE_URI = "http://localhost:5000/api/employees";
const DEPARTMENTS_URI = "http://localhost:5000/api/departments";

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ employeeName: "", phoneNumber: "", position: "", departmentId: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;

  const token = localStorage.getItem("token");
  const { toast } = useToast();

  const fetchEmployees = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(BASE_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.employees) setEmployees(response.data.employees);
      else setError("Failed to load employees");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await axios.get(DEPARTMENTS_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.alldepartments) setDepartments(response.data.alldepartments);
    } catch (error) {
      console.error("Failed to fetch departments", error);
    }
  };

  const handleCreate = async () => {
    setSubmitting(true);
    try {
      const response = await axios.post(BASE_URI, formData, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.employee) {
        await fetchEmployees();
        setFormData({ employeeName: "", phoneNumber: "", position: "", departmentId: "" });
        setShowForm(false);
        toast.success("Employee created successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create employee");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async () => {
    setSubmitting(true);
    try {
      const response = await axios.put(`${BASE_URI}/${editId}`, formData, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.employee) {
        await fetchEmployees();
        setFormData({ employeeName: "", phoneNumber: "", position: "", departmentId: "" });
        setShowForm(false);
        setIsEditing(false);
        setEditId(null);
        toast.success("Employee updated successfully!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update employee");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      const response = await axios.delete(`${BASE_URI}/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.message) {
        await fetchEmployees();
        toast.success("Employee deleted");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete employee");
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    isEditing ? handleUpdate() : handleCreate();
  };

  const handleEdit = (emp) => {
    setFormData({ employeeName: emp.employeeName, phoneNumber: emp.phoneNumber, position: emp.position, departmentId: emp.department?._id || emp.department });
    setIsEditing(true);
    setEditId(emp._id);
    setShowForm(true);
  };

  const openCreate = () => {
    setIsEditing(false);
    setEditId(null);
    setFormData({ employeeName: "", phoneNumber: "", position: "", departmentId: "" });
    setShowForm(true);
  };

  const totalPages = Math.ceil(employees.length / perPage);
  const paginatedEmps = employees.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { fetchEmployees(); fetchDepartments(); }, []);

  useEffect(() => { setCurrentPage(1); }, [employees.length]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-indigo-800">Employee Management</h2>
        <button onClick={openCreate} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
          <FaPlus /> New Employee
        </button>
      </div>

      <Modal isOpen={showForm} onClose={() => { setShowForm(false); setIsEditing(false); }} title={isEditing ? "Edit Employee" : "Add New Employee"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Employee Name</label>
            <input type="text" name="employeeName" value={formData.employeeName} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Phone Number</label>
            <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Position</label>
            <input type="text" name="position" value={formData.position} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Department</label>
            <select name="departmentId" value={formData.departmentId} onChange={handleChange} required
              className="w-full px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept._id} value={dept._id}>{dept.departmentName} ({dept.departmentCode})</option>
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

      {loading && <div className="text-center py-12 text-indigo-600">Loading employees...</div>}
      {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm mb-4">{error}</div>}

      {!loading && !error && (
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 overflow-x-auto">
          <table className="min-w-full divide-y divide-indigo-300">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Position</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Created By</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-indigo-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-indigo-300">
              {paginatedEmps.map((emp) => (
                <tr key={emp._id} className="hover:bg-indigo-100 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-indigo-800">{emp.employeeName}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.phoneNumber}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.position}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.department?.departmentName || "N/A"}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.createdBy?.username || emp.createdBy?.email || "N/A"}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(emp)} className="text-indigo-600 hover:text-indigo-600 transition-colors"><FaEdit className="inline" /></button>
                    <button onClick={() => handleDelete(emp._id)} className="text-indigo-600 hover:text-red-600 transition-colors"><FaTrash className="inline" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          {employees.length === 0 && <div className="text-center py-12 text-indigo-600 text-sm">No employees found.</div>}
        </div>
      )}
    </div>
  );
};

export default Employee;
