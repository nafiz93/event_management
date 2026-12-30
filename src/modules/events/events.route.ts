import { Router } from "express";
import { eventController } from "./events.controller";
import { auth } from "../../middleware/auth";

const route=Router();

export const eventRoute=route;

eventRoute.post("/",auth("organizer"),eventController.postEvent);

eventRoute.get("/",eventController.getEvent);

eventRoute.get("/:id",eventController.getSingleEvent);