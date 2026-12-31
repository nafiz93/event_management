import { Router } from "express";
import { auth } from "../middleware/auth";
import { bookingController } from "./booking.controller";


const route=Router();

export const bookingRouter=route;

bookingRouter.post("/",auth("organizer","attendee"),bookingController.bookingPost)

