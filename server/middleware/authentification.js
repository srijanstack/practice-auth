import dotenv from "dotenv";
import jwt from 'jsonwebtoken';
dotenv.config();

export function authMiddleware(req , res, next){
        const token = req.cookies.token;
        if(!token) return res.status(401).json({error: "Invalid user"})
            try {
     const decoded = jwt.verify(token, process.env.secretkey );
        req.user = decoded;
        next();
        } catch {
    return res.status(403).json({ message: "Invalid token" });
    }
}