import type { MenuItem, Order } from "../types";
import { supabase } from "./supabaseClients";


// 🧾 Fetch Orders
export const fetchOrders = async (): Promise<Order[]> => {
  const { data, error } = await supabase.from("orders").select("*");
  if (error) throw error;
  return data as Order[];
};

// 🍔 Fetch Menu Items
export const fetchMenuItems = async (): Promise<MenuItem[]> => {
  const { data, error } = await supabase.from("menu").select("*");
  if (error) throw error;
  return data as MenuItem[];
};
