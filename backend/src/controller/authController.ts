import { Response, Request } from "express";
import User from "../models/user";
import { generateToken } from "../utils/jwt";



export class AuthController {


static loginUser = async (req: Request, res: Response) => {

    try{
        const {code, password} = req.body;

        const user = await User.findOne({ where: { code } });

        if(!user){
        return  res.status(400).json({'message': 'Invalid credentials' });}

        const isPassword = await user.checkPassword(password);
        
        if(!isPassword){
            return res.status(400).json({'message': 'Invalid credentials' });
        }

        const token = generateToken(user.id);
        res.json(token)
        console.log(token);



    }

    catch(error){
        res.status(500).json({'message': 'Internal server error' });
        console.error('Error logging in user:', error);
    }
}

static adminAccess = async (req: Request, res: Response) => {
    const user = req.user;
    res.json(user);
}


}

