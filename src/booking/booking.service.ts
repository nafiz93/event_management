import type { Response } from "express";
import { pool } from "../config/db";
import type { Ibooking } from "../types/type";
import type { jwtPayload } from "../modules/auth/auth.service";

const bookingInsertIntoDb = async (payload: Ibooking,res:Response,user:jwtPayload) => {
  const { event_id, tickets_booked } = payload;

  const {id}=user;


  //find the event
  const event = await pool.query(
    `
        
        SELECT * FROM events WHERE id=$1
        `,
    [event_id],
  );

  return event.rows[0]
 if (event.rowCount === 0) {
    res.status(404).json({
      status: 404,
      error: "Not Found",
    });

    return
  }
//matching the user id with the event organizer_id

//if(id===)


};

export const bookingService = {
  bookingInsertIntoDb,
};
