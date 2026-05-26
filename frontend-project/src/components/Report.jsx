import { useState, useEffect } from "react";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import Pagination from "./Pagination";
import { FaFileAlt, FaSearch, FaFileExcel, FaChartBar, FaChartPie, FaChartLine } from "react-icons/fa";

const BASE_URI = "http://localhost:5000/api/reports";
const PAYMENTS_URI = "http://localhost:5000/api/payments";
const monthsList = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const now = new Date();
const currentYear = now.getFullYear();
const startYear = 2020;
const yearsList = [];
for (let y = currentYear; y >= startYear; y--) yearsList.push(y);
yearsList.push(currentYear + 1);

const BarChart = ({ data, labelKey, valueKey, label, color }) => {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data.map((d) => d[valueKey]), 1);
  return (
    <div className="bg-white rounded-lg border border-indigo-300 p-4">
      <h4 className="text-sm font-semibold text-indigo-700 mb-3 flex items-center gap-2"><FaChartBar className="text-indigo-600" /> {label}</h4>
      <div className="flex items-end gap-2 h-40">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-[10px] text-indigo-600 font-medium">{d[valueKey]?.toLocaleString()}</span>
            <div className="w-full rounded-t transition-all duration-500" style={{ height: `${(d[valueKey] / max) * 100}%`, backgroundColor: color || "#4f46e5", minHeight: d[valueKey] > 0 ? "4px" : "0" }} />
            <span className="text-[10px] text-indigo-600 truncate w-full text-center">{d[labelKey]?.split(" ").slice(0, 2).join(" ") || ""}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PieChart = ({ data, labelKey, valueKey, label }) => {
  if (!data || data.length === 0) return null;
  const total = data.reduce((s, d) => s + d[valueKey], 0) || 1;
  const colors = ["#4f46e5", "#06b6d4", "#f59e0b", "#ef4444", "#10b981", "#8b5cf6"];
  let cumulative = 0;
  return (
    <div className="bg-white rounded-lg border border-indigo-300 p-4">
      <h4 className="text-sm font-semibold text-indigo-700 mb-3 flex items-center gap-2"><FaChartPie className="text-indigo-600" /> {label}</h4>
      <div className="flex items-center gap-6">
        <svg viewBox="0 0 100 100" className="w-36 h-36 shrink-0">
          {data.map((d, i) => {
            const pct = d[valueKey] / total;
            if (pct === 0) return null;
            const startAngle = cumulative * 360;
            const endAngle = startAngle + pct * 360;
            cumulative += pct;
            const x1 = 50 + 40 * Math.cos((startAngle - 90) * Math.PI / 180);
            const y1 = 50 + 40 * Math.sin((startAngle - 90) * Math.PI / 180);
            const x2 = 50 + 40 * Math.cos((endAngle - 90) * Math.PI / 180);
            const y2 = 50 + 40 * Math.sin((endAngle - 90) * Math.PI / 180);
            const largeArc = pct > 0.5 ? 1 : 0;
            return <path key={i} d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`} fill={colors[i % colors.length]} />;
          })}
          <circle cx="50" cy="50" r="20" fill="white" />
        </svg>
        <div className="space-y-1.5">
          {data.map((d, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 rounded-sm shrink-0" style={{ backgroundColor: colors[i % colors.length] }} />
              <span className="text-indigo-600">{d[labelKey]}</span>
              <span className="text-indigo-600 font-medium">{((d[valueKey] / total) * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TrendChart = ({ data, label }) => {
  if (!data || data.length < 2) return null;
  const values = data.map((d) => d.total);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const w = 600, h = 160, px = 40, py = 20;
  const stepX = (w - px * 2) / (data.length - 1);
  const pts = data.map((d, i) => `${px + i * stepX},${py + (h - py * 2) * (1 - (d.total - min) / range)}`).join(" ");
  return (
    <div className="bg-white rounded-lg border border-indigo-300 p-4 col-span-full">
      <h4 className="text-sm font-semibold text-indigo-700 mb-3 flex items-center gap-2"><FaChartLine className="text-indigo-600" /> {label}</h4>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-40">
        <polyline fill="none" stroke="#4f46e5" strokeWidth="2" points={pts} />
        {data.map((d, i) => {
          const x = px + i * stepX;
          const y = py + (h - py * 2) * (1 - (d.total - min) / range);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill="#4f46e5" />
              <text x={x} y={h - 5} textAnchor="middle" className="text-[8px]" fill="#6366f1">{d.label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

const Report = () => {
  const [months, setMonths] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState(currentYear.toString());
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [allPayments, setAllPayments] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 5;
  const token = localStorage.getItem("token");
  const { toast } = useToast();

  const fetchAvailableMonths = async () => {
    try {
      const response = await axios.get(`${BASE_URI}/available-months`, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.months) setMonths(response.data.months);
    } catch (error) { console.error("Failed to fetch months", error); }
  };

  const fetchAllPayments = async () => {
    try {
      const response = await axios.get(PAYMENTS_URI, { headers: { Authorization: `Bearer ${token}` } });
      if (response.data.allPayments) setAllPayments(response.data.allPayments);
    } catch (error) { console.error("Failed to fetch payments", error); }
  };

  const generateReport = async () => {
    if (!selectedMonth || !selectedYear) { toast.error("Please select both month and year"); return; }
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${BASE_URI}/payroll`, { params: { month: selectedMonth, year: selectedYear }, headers: { Authorization: `Bearer ${token}` } });
      setReport(response.data);
      setCurrentPage(1);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to generate report");
      setReport(null);
    } finally { setLoading(false); }
  };

  const exportExcel = () => {
    if (!report?.employees?.length) { toast.error("No data to export"); return; }
    const rows = [
      ["Employee Name", "Position", "Department", "Gross Salary", "Total Allowance", "Total Deduction", "Net Salary", "Status"],
      ...report.employees.map((e) => [e.employeeName, e.position, e.department, e.grossSalary, e.totalAllowance, e.totalDeduction, e.netSalary, e.paymentStatus])
    ];
    const xml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Worksheet ss:Name="Payroll">
  <Table>${rows.map((row) => `
   <Row>${row.map((cell) => `<Cell><Data ss:Type="String">${cell ?? ""}</Data></Cell>`).join("")}</Row>`).join("")}
  </Table>
 </Worksheet>
</Workbook>`;
    const blob = new Blob([xml], { type: "application/vnd.ms-excel" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `payroll_${selectedMonth}_${selectedYear}.xls`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Report exported as Excel");
  };

  const paymentStatusData = allPayments.reduce((acc, p) => {
    const status = p.paymentStatus || "Unknown";
    const existing = acc.find((a) => a.label === status);
    if (existing) existing.value++;
    else acc.push({ label: status, value: 1 });
    return acc;
  }, []);

  const monthlyTrend = monthsList.map((m, mi) => {
    const total = allPayments.filter((p) => p.month === m && p.year === parseInt(selectedYear)).reduce((s, p) => s + (p.netSalary || 0), 0);
    return { label: m.substring(0, 3), total };
  });

  const totalPages = Math.ceil((report?.employees?.length || 0) / perPage);
  const paginatedEmps = (report?.employees || []).slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { fetchAvailableMonths(); fetchAllPayments(); }, []);

  useEffect(() => { setCurrentPage(1); }, [report?.employees?.length]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-indigo-800">Payroll Analytics & Reports</h2>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5 mb-6">
        <div className="flex items-end gap-4 flex-wrap">
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Month</label>
            <select value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
              <option value="">Select Month</option>
              {monthsList.map((m) => (<option key={m} value={m}>{m}</option>))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-indigo-700 mb-1">Year</label>
            <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}
              className="px-3 py-2 border border-indigo-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
              <option value="">Select Year</option>
              {yearsList.map((y) => (<option key={y} value={y}>{y}</option>))}
            </select>
          </div>
          <button onClick={generateReport} disabled={loading}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50">
            <FaSearch /> {loading ? "Generating..." : "Generate Report"}
          </button>
          {report && report.employees?.length > 0 && (
            <button onClick={exportExcel}
              className="flex items-center gap-2 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 rounded-md text-sm font-medium transition-colors">
              <FaFileExcel /> Export Excel
            </button>
          )}
        </div>
      </div>

      {months.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 p-5 mb-6">
          <h3 className="text-sm font-semibold text-indigo-700 mb-3">Available Reports</h3>
          <div className="flex flex-wrap gap-2">
            {months.map((item, index) => (
              <button key={index} onClick={() => { setSelectedMonth(item.month); setSelectedYear(item.year.toString()); setTimeout(generateReport, 0); }}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-indigo-600 bg-indigo-100 hover:bg-indigo-100 rounded-md transition-colors">
                <FaFileAlt className="text-indigo-600" /> {item.month} {item.year}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <PieChart data={paymentStatusData} labelKey="label" valueKey="value" label="Payment Status Distribution" />
        <BarChart data={report?.employees || []} labelKey="employeeName" valueKey="netSalary" label="Net Salary by Employee" color="#4f46e5" />
        <BarChart data={report?.employees || []} labelKey="employeeName" valueKey="totalAllowance" label="Allowances by Employee" color="#06b6d4" />
        <BarChart data={report?.employees || []} labelKey="employeeName" valueKey="totalDeduction" label="Deductions by Employee" color="#ef4444" />
        <TrendChart data={monthlyTrend} label="Monthly Net Salary Trend" />
      </div>

      {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-md text-sm mb-4">{error}</div>}

      {report && (
        <div className="bg-white rounded-lg shadow-sm border border-indigo-300 overflow-x-auto">
          <div className="px-6 py-4 border-b border-indigo-300 bg-indigo-100">
            <h3 className="text-base font-semibold text-indigo-800">{report.message}</h3>
          </div>
          <table className="min-w-full divide-y divide-indigo-300">
            <thead className="bg-indigo-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Position</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Allowance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Deduction</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-indigo-600 uppercase tracking-wider">Net Salary</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-indigo-300">
              {paginatedEmps.map((emp, index) => (
                <tr key={index} className="hover:bg-indigo-100 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-indigo-800">{emp.employeeName}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.position}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.department}</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.totalAllowance?.toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-sm text-indigo-600">{emp.totalDeduction?.toLocaleString()} RWF</td>
                  <td className="px-6 py-4 text-sm font-semibold text-indigo-800">{emp.netSalary?.toLocaleString()} RWF</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          {(!report.employees || report.employees.length === 0) && (
            <div className="text-center py-12 text-indigo-600 text-sm">No employees found for this period.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default Report;
