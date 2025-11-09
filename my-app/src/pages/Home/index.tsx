
import { ShoppingBag, Users, DollarSign, PieChart } from "lucide-react";
import Card from "../../components/Card";

const HomePage = () => {
  const stats = [
    { title: "Total Orders", value: 1243, icon: <ShoppingBag size={24} /> },
    { title: "Customers", value: 256, icon: <Users size={24} /> },
    { title: "Revenue", value: "$9,420", icon: <DollarSign size={24} /> },
    { title: "Pending Orders", value: 34, icon: <PieChart size={24} /> },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h2>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item) => (
          <Card key={item.title} {...item} />
        ))}
      </div>

      {/* Placeholder for additional UI (charts, recent orders, etc.) */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-medium mb-3">Recent Orders</h3>
        <p className="text-sm text-gray-500">Coming soon...</p>
      </div>
    </div>
  );
};

export default HomePage;
