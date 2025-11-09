export interface Order {
  id: string;
  customer: string;
  amount: number;
  status: "Pending" | "Completed" | "Cancelled";
  created_at?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image?: string;
  category?: string;
  created_at?: string;
}
