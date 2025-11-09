// src/components/Navbar/Navbar.tsx
const Navbar = () => {
  return (
    <header className="flex items-center justify-between bg-white shadow-sm px-6 py-4">
      <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>

      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="border rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring focus:ring-indigo-200"
        />
        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
      </div>
    </header>
  );
};

export default Navbar;
