import { Response, Request, NextFunction } from "express";
import jwt from 'jsonwebtoken';
import User from "../models/user";

declare global{
    namespace Express {
        interface Request{
            user?: User
        }
    }
}

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
     const bearer = req.headers.authorization;

    if(!bearer){
        const error = new Error('No token provided');
        return res.status(401).json({message: error.message});
    }
    const [,token] = bearer.split(' ');


    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(typeof decoded === 'object' && 'id' in decoded){
            req.user = await User.findByPk(decoded.id, {
                attributes: ['id', 'code',]
            });

           next();
        }
        
    }
    catch(error){
        res.status(500).json({'message': 'Internal server error' });
    }

   

}
