
import express, { type Application, type Request, type Response } from "express"
import config from "./config/env";


export const  app:Application=express();
export const port =config.port;

app.get('/',(req:Request,res:Response)=>{
    res.send("hello world")
});

