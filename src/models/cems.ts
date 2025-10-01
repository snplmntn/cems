export type Role = "admin" | "organizer" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string | null;
  location?: string | null;
  date: string; 
  created_by: string;
  created_at: string;
}

export interface Registration {
  id: string;
  event_id: string;
  user_id: string;
  status: "pending" | "confirmed" | "cancelled";
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  event_id?: string | null;
  message: string;
  read_status: boolean;
  created_at: string;
}
