import { Loader2 } from "lucide-react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

const Button = ({ loading, children, ...props }: ButtonProps) => (
  <button
    {...props}
    disabled={loading}
    className={`px-4 py-2 rounded-md font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition disabled:opacity-70 disabled:cursor-not-allowed`}
  >
    {loading ? (
      <span className="flex items-center gap-2">
        <Loader2 className="animate-spin" size={16} />
        Loading...
      </span>
    ) : (
      children
    )}
  </button>
);

export default Button;
