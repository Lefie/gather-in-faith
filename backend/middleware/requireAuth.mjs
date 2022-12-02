
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';


const User = mongoose.model('User');

const requireAuth = async (req,res,next) =>{

    const { authorization } = req.headers
    if(!authorization){
        return res.status(401).json({error:"authorization token required"})
    }

    const token = authorization.split(' ')[1];

    try {
        const {_id} = jwt.verify(token,process.env.SECRET);
        req.user = await User.findOne({_id}).select('_id'); //req.user._id
        next();

    }catch(error){
        console.log(error)
        res.status(401).json({error:"Request not authorized"})
    }

}

export default requireAuth;



