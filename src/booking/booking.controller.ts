import { response, type Request, type Response } from "express";
import { bookingService } from "./booking.service";


const bookingPost=async(req:Request,res:Response)=> {

    
   if (!req.user) {
    res.status(401).json({
        success: false,
        message: "Unauthorized access"
    });
    return;
}

    const result=await bookingService.bookingInsertIntoDb(req.body,res,req.user);

    console.log(result)
}

export const bookingController={
    bookingPost
}