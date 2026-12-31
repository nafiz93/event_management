import type { Request, Response } from "express";
import { eventService } from "./events.service";

const postEvent = async (req: Request, res: Response) => {
  try {
    const data = await eventService.postEventInDatabase(req.body, req.user);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: data.rows[0],
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getEvent = async (req: Request, res: Response) => {
  try {

    
    const result = await eventService.getEventInDatabase(req.query);
    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getSingleEvent = async (req: Request, res: Response) => {
  try {
    const result = await eventService.getSingleEventFromDatabase(req.params);

    if(result.rowCount===0){

      throw new Error("no data found")
    }

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error:any) {
    
    res.status(500).json({
      success: false,
      message: error?.message
    });
  }
};

export const eventController = {
  postEvent,
  getEvent,
  getSingleEvent,
};
