import axios from "axios";
import jwt from 'jsonwebtoken'
import { oauth2client } from '../config/googleConfig.js'
import User from '../models/userModel.js'


export const googleLogin = async(req,res)=>{
  const code = req.query.code;
    try {
        const googleRes = await oauth2client.getToken(code);
        oauth2client.setCredentials(googleRes.tokens);
        const userRes = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${googleRes.tokens.access_token}`
        );
        const { email, name, picture } = userRes.data;
        
        let user = await User.findOne({ email });
        
        if (!user) {
            user = await User.create({
                googleId:userRes.data.id,
                name,
                email,
                picture
            });
        }
        const { _id } = user;
        const token = jwt.sign({ _id, email },
            process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_TIMEOUT,
        });
        res.status(200).json({
            message: 'success',
            token,
            user,
        });
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}