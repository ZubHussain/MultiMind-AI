import { useNavigate } from "react-router-dom";
import { getUser } from '../assets/localStorage.js';

const Navbar = () => {
  const navigate = useNavigate()
   const user = getUser()
   console.log(user);
   
    return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md px-6 py-3 flex items-center justify-between z-50">
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={()=>navigate('/ai')}>
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center text-white font-bold">AI</div>
          <div>
            <span className="text-lg font-bold">MultiMind AI</span>
            <div className="text-xs text-gray-500 -mt-0.5">Suite of AI tools</div>
          </div>
        </div>

      {/* User Profile */}
      <div className="flex items-center gap-4">
        <button className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:border-green-600 hover:text-green-600 hover:bg-green-50 transition"
        onClick={()=>navigate('/ai/dashboard')}>
          Dashboard
        </button>
        <img
          src={user?.picture || 'avatar.png'}
          alt="User Profile"
          className="w-10 h-10 rounded-full object-cover cursor-pointer border-2 border-blue-500"
        />
      </div>
    </nav>
  );
};

export default Navbar;
