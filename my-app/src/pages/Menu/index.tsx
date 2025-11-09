import Loader from "../../components/Loader";
import { useMenu } from "../../hooks/useMenu";


const MenuPage = () => {
  const { data = [], isLoading, isError } = useMenu();

  if (isLoading) return <Loader />;
  if (isError) return <p className="text-red-500">Failed to load menu items.</p>;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Menu Items</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover rounded-md"
            />
            <div className="mt-3">
              <h3 className="font-medium text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500 mt-1">${item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuPage;
