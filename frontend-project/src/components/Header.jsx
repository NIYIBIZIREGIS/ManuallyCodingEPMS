import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { FaUserCircle, FaSignOutAlt, FaBars } from "react-icons/fa";

const Header = ({ onToggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/"); };

  return (
    <header className="h-16 bg-white border-b border-indigo-300 flex items-center justify-between px-3 md:px-6 shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={onToggleSidebar} className="lg:hidden text-indigo-600 hover:text-indigo-800 p-1.5 -ml-1">
          <FaBars className="text-xl" />
        </button>
        <div className="text-indigo-600 text-xs md:text-sm">
          <span className="hidden sm:inline text-indigo-600 font-medium">
            {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </span>
          <span className="sm:hidden text-indigo-600 font-medium">
            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex items-center gap-1.5 md:gap-2 text-indigo-600">
          <FaUserCircle className="text-lg md:text-xl text-indigo-600" />
          <span className="text-sm font-medium hidden md:inline">{user?.username}</span>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-1 px-2 md:px-3 py-1.5 text-xs md:text-sm text-indigo-600 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors">
          <FaSignOutAlt /> <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
