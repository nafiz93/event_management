export interface Iuser {
  name: string;
  email: string;
  password: string;
  role?: "attendee" | "organizer";
}

export type Role = "organizer" | "attendee";

export interface UserRow {
  id: number;
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface Ibooking {
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: number;
  status: string;
}


