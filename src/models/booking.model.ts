export interface Booking {
  id: number;
  customer_id: number;
  vehicle_id: number;
  rent_start_date: string; // ISO date string
  rent_end_date: string;   // ISO date string
  total_price: number;
  status: 'active' | 'cancelled' | 'returned' | string;
}
