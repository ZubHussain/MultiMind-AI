import { Home, Users, LogOut, ArrowLeft } from "lucide-react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { getUser, clearUser } from "../assets/localStorage.js";

const DashBoardLayout = ({ children }) => {  // ✅ Accept children
  const navigate = useNavigate();
  const location = useLocation();
  const user = getUser();

  const handleLogout = () => {
    clearUser();
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col justify-between fixed h-screen">
        <div>
          {/* Back Arrow */}
          <div className="flex items-center px-1 py-1">
            <button
              onClick={() => navigate('/ai')}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <ArrowLeft size={20} className="text-gray-700" />
            </button>
          </div>

          {/* User Profile */}
          <div className="flex flex-col items-center py-1">
            <img
              className="w-16 h-16 rounded-full bg-purple-500 text-white flex items-center justify-center text-2xl font-bold"
              src={user?.picture || avatar}
              alt=""
            />
            <h2 className="mt-2 text-lg font-semibold">{user?.name}</h2>
          </div>

          {/* Navigation */}
          <nav className="mt-2">
            <ul>
              <li>
                <Link
                  to="/ai/dashboard"
                  className={`w-full flex items-center gap-3 px-6 py-3 transition ${
                    location.pathname === "/ai/dashboard"
                      ? "bg-purple-100 text-purple-600 font-medium"
                      : "text-gray-700 hover:bg-purple-100 hover:text-purple-600"
                  }`}
                >
                  <Home size={18} />
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/ai/community"
                  className={`w-full flex items-center gap-3 px-6 py-3 transition ${
                    location.pathname === "/ai/community"
                      ? "bg-purple-100 text-purple-600 font-medium"
                      : "text-gray-700 hover:bg-purple-100 hover:text-purple-600"
                  }`}
                >
                  <Users size={18} />
                  Community
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Logout Button */}
        <div className="p-6">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-6 py-3 text-red-600 hover:bg-red-100 rounded-lg transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* ✅ Main Content Area */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};

export default DashBoardLayout;
