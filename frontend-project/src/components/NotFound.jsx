import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen bg-indigo-100 flex items-center justify-center p-4">
    <div className="text-center">
      <h1 className="text-5xl sm:text-6xl font-bold text-indigo-300 mb-4">404</h1>
      <p className="text-base sm:text-lg text-indigo-600 mb-6">Page not found</p>
      <Link to="/dashboard" className="inline-flex bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">Go to Dashboard</Link>
    </div>
  </div>
);

export default NotFound;
