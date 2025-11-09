type CardProps = {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
};

const Card = ({ title, value, icon }: CardProps) => (
  <div className="bg-white shadow-md rounded-lg p-5 flex items-center justify-between hover:shadow-lg transition-shadow">
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <h3 className="text-xl font-bold mt-1">{value}</h3>
    </div>
    {icon && <div className="text-indigo-600">{icon}</div>}
  </div>
);

export default Card;
