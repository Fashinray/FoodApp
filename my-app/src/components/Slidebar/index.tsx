// src/components/Sidebar/Sidebar.tsx
import { NavLink } from "react-router-dom";
import { Home, Users, Settings } from "lucide-react";

const Sidebar = () => {
  const links = [
    { name: "Home", path: "/", icon: <Home size={20} /> },
    { name: "Users", path: "/users", icon: <Users size={20} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={20} /> },
  ];

  return (
    <aside className="w-64 bg-white border-r shadow-sm hidden md:flex flex-col">
      <div className="px-6 py-4 border-b">
        <h2 className="text-lg font-bold text-indigo-600">My Dashboard</h2>
      </div>

      <nav className="flex-1 p-4">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 ${
                isActive ? "bg-indigo-50 text-indigo-600 font-medium" : ""
              }`
            }
          >
            {link.icon}
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
