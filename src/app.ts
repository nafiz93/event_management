
import express, { type Application, type Request, type Response } from "express"
import config from "./config/env";
import { authRouter } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/events/events.route";
import { bookingRouter } from "./booking/booking.route";


export const  app:Application=express();
export const port =config.port;

app.use(express.json());


app.use("/api/v1/auth",authRouter);

app.use("/api/v1/events",eventRoute);

app.use("/api/v1/bookings",bookingRouter)