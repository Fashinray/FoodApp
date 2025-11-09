import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { supabase } from "../services/supabaseClients";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <header className="flex justify-between items-center bg-white shadow-md px-6 py-3">
      {/* Logo / Title */}
      <h1 className="text-xl font-semibold text-indigo-600">Foodie Admin</h1>

      {/* Search Input */}
      <div className="flex-1 mx-6">
        <input
          type="text"
          placeholder="Search orders, customers..."
          className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring focus:ring-indigo-200"
        />
      </div>

      {/* Profile / Logout */}
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/40"
          alt="User Avatar"
          className="w-9 h-9 rounded-full border"
        />
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-500"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
