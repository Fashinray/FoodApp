import { NavLink } from "react-router-dom";
import { Home, ShoppingBag, Settings, MenuSquare } from "lucide-react";

const Sidebar = () => {
  const navLinks = [
    { path: "/", label: "Dashboard", icon: <Home size={18} /> },
    { path: "/orders", label: "Orders", icon: <ShoppingBag size={18} /> },
    { path: "/menu", label: "Menu", icon: <MenuSquare size={18} /> },
    { path: "/settings", label: "Settings", icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-60 bg-white shadow-md flex flex-col">
      <div className="h-16 flex items-center justify-center border-b">
        <h2 className="text-lg font-semibold text-indigo-600">Food Order</h2>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-600"
              }`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
