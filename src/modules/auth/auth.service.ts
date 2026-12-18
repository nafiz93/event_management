import { pool } from "../../config/db";
import config from "../../config/env";
import bcrypt from "bcrypt";
import type { Iuser } from "../../utils/type";
import jwt from "jsonwebtoken";
import type { StringValue } from "ms";

const signup = async (payload: Iuser) => {
  
    const { name, email, password, role } = payload;

    const hashPassword = await bcrypt.hash(password, 10);

    const users = await pool.query(
      ` INSERT INTO users (name,email,password,role )
VALUES ($1, $2, $3,$4) RETURNING * `,
      [name, email, hashPassword, role],
    );

    delete users.rows[0].password;

    const result=users.rows[0]
    

    return result

  } 

  
  const loginUser = async (paylaod: { email: string; password: string }) => {

  const { email, password } = paylaod;

  const result = await pool.query(
    `
        
        SELECT * FROM users WHERE email=$1
        
        `,
    [email],
  );

  

  if (result.rowCount === 0) {
    throw new Error("incorrect credentials");
  }
  const isPasswordMatched = await bcrypt.compare(
    password,
    result.rows[0].password,
  );
  if (!isPasswordMatched) {
    throw new Error("Incorrect credentials");
  }
  const jwtPayload = {
    id: result.rows[0].id,
    role: result.rows[0].role,
  };

  const secret = config.jwt_secret;
  if (!secret) throw new Error("JWT secret missing");
  const accessToken = jwt.sign(jwtPayload, secret,
{ expiresIn: config.jwt_expires as StringValue });

return  accessToken;
};








export const authService = {
  
  signup,
  loginUser
};
