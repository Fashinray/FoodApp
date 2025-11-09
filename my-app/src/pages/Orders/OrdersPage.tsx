import Loader from "../../components/Loader";
import { useOrders } from "../../hooks/useOrders";


const OrdersPage = () => {
  const { data = [], isLoading, isError } = useOrders();

  if (isLoading) return <Loader />;
  if (isError) return <p className="text-red-500">Failed to load orders.</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Orders</h2>
      <div className="overflow-x-auto bg-white shadow-md rounded-lg">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-gray-100 text-gray-600 uppercase">
            <tr>
              <th className="py-3 px-4">ID</th>
              <th className="py-3 px-4">Customer</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{order.id}</td>
                <td className="py-3 px-4">{order.customer}</td>
                <td className="py-3 px-4">${order.amount}</td>
                <td
                  className={`py-3 px-4 font-medium ${
                    order.status === "Completed"
                      ? "text-green-600"
                      : order.status === "Pending"
                      ? "text-yellow-600"
                      : "text-gray-600"
                  }`}
                >
                  {order.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
