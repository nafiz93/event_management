import type { Request, Response } from "express";
import { authService } from "./auth.service";





const signup=async(req:Request,res:Response)=>{

    try {
        const {name,email,password,role}=req.body

       
     const result=await authService.signup(req.body)

     

    res.status(201).json({
        success: true,
        message: "Created successfully",
        data:result
    });

} catch (error:any) {

    res.status(500).json({
        success: false,
        message: error.message,
        
    });
}
   


}

const login=async(req:Request,res:Response)=>{

    try {
    const result=await authService.loginUser(req.body)

    res.status(201).json({
        success: true,
        message: "login successful",
        data:result
    });

} catch (error:any) {

    res.status(500).json({
        success: false,
        message: error.message,
       
    });
}
}


export const authController={
    
    signup,
    login
}