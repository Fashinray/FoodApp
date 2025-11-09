import { create } from "zustand";
import type { MenuItem, Order } from "../types";


interface DataStore {
  orders: Order[];
  menuItems: MenuItem[];
  setOrders: (orders: Order[]) => void;
  setMenuItems: (menuItems: MenuItem[]) => void;
}

export const useDataStore = create<DataStore>((set) => ({
  orders: [],
  menuItems: [],
  setOrders: (orders) => set({ orders }),
  setMenuItems: (menuItems) => set({ menuItems }),
}));
