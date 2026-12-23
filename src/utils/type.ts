
export type Iuser = {
    name: string;
    email: string;
    password: string;
    role?: "attendee" | "organizer";
};

export type Role= "organizer" | "attendee";



export type UserRow = {
    id: number;
    name: string;
    email: string;
    password: string;
    role: Role;
};

