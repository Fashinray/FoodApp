import { useQuery } from "@tanstack/react-query";
import { useDataStore } from "../store/useDataStore";
import { fetchOrders } from "../services/supabaseService";


// Example Order type
type Order = {
  id: string;
  customer_name: string;
  total: number;
};

export const useOrders = () => {
  const { setOrders } = useDataStore();

  return useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: fetchOrders,
    onSuccess: (data: any) => setOrders(data),
    staleTime: 1000 * 60 * 5, // 5 mins cache
  });
};
