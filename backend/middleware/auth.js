import { request } from 'express';
import jwt from 'jsonwebtoken';

const authMiddleware = async (req, res, next) => {
    //console.log('*************************Authorization Header:', req.headers['authorization']);

    const token = req.headers['authorization']?.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({ success: false, message: "No token provided" });
    }

    try {
        const secret = 'random#secret'; 
        const decodedToken = jwt.verify(token, secret); 
      //  console.log("before",req.body)
        req.body.userId = decodedToken.id; 
       // console.log("after",req.body) 
        next();  
    } catch (error) {
        console.error("JWT Verification Error:", error);
        return res.status(401).json({ success: false, message: "Error verifying token" });
    }
};

export default authMiddleware;


