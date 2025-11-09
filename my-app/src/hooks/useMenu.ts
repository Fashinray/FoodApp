import { useQuery } from "@tanstack/react-query";
import { useDataStore } from "../store/useDataStore";
import { fetchMenuItems } from "../services/supabaseService";
import type { MenuItem } from "../types";

export const useMenu = () => {
  const { setMenuItems } = useDataStore();

  return useQuery<MenuItem[]>({
    queryKey: ["menuItems"],
    queryFn: fetchMenuItems,
    onSuccess: (data) => setMenuItems(data),
    staleTime: 1000 * 60 * 10,
  });
};
