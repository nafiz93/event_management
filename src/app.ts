
import express, { type Application, type Request, type Response } from "express"
import config from "./config/env";
import { authRouter } from "./modules/auth/auth.route";
import { eventRoute } from "./modules/events/events.route";


export const  app:Application=express();
export const port =config.port;

app.use(express.json());


app.use("/app/v1/auth",authRouter);

app.use("/app/v1/events",eventRoute)