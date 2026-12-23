import type { NextFunction, Request, Response } from "express";
import type { Role } from "../utils/type";
import type { jwtPayload } from "../modules/auth/auth.service";
import jwt from "jsonwebtoken";
import config from "../config/env";
import { pool } from "../config/db";

//set the outer function with the peramere
export const auth = (...role: Role[]) => {
  //make the inner function which is the real middleware function

  return async (req: Request, res: Response, next: NextFunction) => {
    // get the token from the request.header and for the future we have to remember that we can use this ternary operator for the coditional variable ...like this variable can be this or this....so in this situation we will use this ternary operator and to use this ternary operator we can use defferent method such as startswith then endswith or others

    const token = req.headers.authorization?.startsWith("Bearer")
      ? req.headers.authorization.split(" ")[1]
      : req.headers.authorization;

    //check whether token exist or not

    if (!token) {
      res.status(401).json({
        success: false,
        message: "Unauthorized access!!",
      });
      return;
    }

    //here we are adding this decode variable globally and using let cause cant use the const---the rule to use const is need to decalre the value along so need to declare this with the let and here for the let just need to name the variable and set the type and in the trycatch we will set the value of this let variable and then can use this let variable anywhere in this code file

    let decode: jwtPayload;

    //now verify the token whether this could be valid either invalid so use the trycatch

    try {
      decode = jwt.verify(token as string, config.jwt_secret) as jwtPayload;
    } catch (error) {
      res.status(401).json({
        success: false,
        message: "Invalid or expired token!!",
      });
      return;
    }

    if (typeof decode.role !== "string" && !decode.role) {
      res.status(401).json({
        success: false,
        message: "Invalid token payload!!",
      });

      return;
    }

    // now this is vital to checke the database whether this user exist or not. suppose the user generated this token yesterday so with this token verification done. now we have to check that, this user's current situation is is exist or not. might be admin delete his account but he has this verified token. so we must have to check the database to know wheter customer exist or not.

    const result = await pool.query(
      `
      
      SELECT FROM users WHERE id=$1

      `,
      [decode.id],
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found!!",
      });
      return;
    }

    if (role.length == 0 && !role.includes(decode.role)) {
      res.status(403).json({
        success: false,
        message: "Unauthorized access!!",
      });
      return;
    }

    req.user = decode;
    console.log(req.user);

    next();
  };
};

/*so the whole steps are 

1. get the token
2.check token have or not
3.verify the token
4.check the database (what is the user current situation) by the token decoded eamil or id
5.finally check whether user has the authrization to make this request or not
6. since this decode is the local variable so set this to the req.user so can get the info from everywhere cause if we want to get the info by this decode then we have to verify token which is complecated but if we set this to the request then form anywhere we can access this info

*/
