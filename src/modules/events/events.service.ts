import { pool } from "../../config/db";


const postEventInDatabase=async(paylaod:any,organizer_id_payload:any)=> {
    
const {
  title,
  description,
  category,
  date,
  location,
  total_seats,
  price
} = paylaod;

const {id}=organizer_id_payload;

console.log(id,"this is the organizer id")


const available_seats=total_seats;
const result = await pool.query(
  `INSERT INTO events 
  (title, description, category, date, location, total_seats,available_seats, price,organizer_id)
  VALUES ($1, $2, $3, $4, $5, $6, $7,$8,$9)
  RETURNING *`,
  [title, description, category, date, location, total_seats,available_seats, price,id]
);
console.log(result)
return result
}


export const eventService={
    postEventInDatabase
}