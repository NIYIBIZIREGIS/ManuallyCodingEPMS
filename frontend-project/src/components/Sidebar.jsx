import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaBuilding, FaUsers, FaMoneyBillWave, FaMinusCircle, FaCreditCard, FaFileAlt, FaTimes } from "react-icons/fa";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: FaTachometerAlt },
  { to: "/department", label: "Departments", icon: FaBuilding },
  { to: "/employee", label: "Employees", icon: FaUsers },
  { to: "/allowance", label: "Allowances", icon: FaMoneyBillWave },
  { to: "/deduction", label: "Deductions", icon: FaMinusCircle },
  { to: "/payment", label: "Payments", icon: FaCreditCard },
  { to: "/reports", label: "Reports", icon: FaFileAlt },
];

const Sidebar = ({ mobileOpen, onClose }) => (
  <>
    <div className={`fixed inset-0 bg-black/50 z-30 transition-opacity lg:hidden ${mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={onClose} />
    <aside className={`w-64 bg-indigo-800 text-white flex flex-col fixed left-0 top-0 h-screen z-40 transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="px-4 py-4 border-b border-indigo-700 shrink-0 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">Payroll MS</h1>
          <p className="text-xs text-indigo-300 mt-0.5">Management System</p>
        </div>
        <button onClick={onClose} className="lg:hidden text-indigo-300 hover:text-white p-1">
          <FaTimes className="text-lg" />
        </button>
      </div>
      <nav className="flex-1 py-4 space-y-1 px-3 overflow-y-auto">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-700 text-white"
                  : "text-indigo-200 hover:bg-indigo-700/50 hover:text-white"
              }`
            }
          >
            <Icon className="text-base shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  </>
);

export default Sidebar;
