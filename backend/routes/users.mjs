import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';

const router = express.Router();
const User = mongoose.model('User');

router.get("/getUsers",(req,res)=>{
    User.find().populate("club").exec((err,users)=>{
        if (err){
            res.status(400).json({error:err.message});
        }

        res.status(200).json(users);
       users.map((user)=>{
        if(user.club){
            console.log(user.club.clubName);
        }
        });
        
    })
})

router.post("/createUser",(req,res)=>{
    const {userType,fullname,email,password,club} = req.body;
    console.log(req.body);
    User.create({userType,fullname,email,password,club},(err,user)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        res.status(200).json(user);
    });
})

router.patch("/updateUser/:id",(req,res)=>{
   const userId = req.params.id; // the user that we want to update 
   if(!mongoose.Types.ObjectId.isValid(userId)){
    return res.status(404).json({error:"user not found"});
    
    }

    User.findByIdAndUpdate({_id:userId},{...req.body}).populate("club").exec(
        (err,data)=>{
            if(err){
                res.status(400).json({error: err.message});
                return;
            }

            res.status(200).json(data);

        }
    )

})

router.delete("/deleteUser/:id",(req,res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"user not found"})
    }

     User.findOneAndDelete({_id:id},(err,data)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        console.log("User to delete");
        res.status(200).json(data);

    });

    
})

export default router;

