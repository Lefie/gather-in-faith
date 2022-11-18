import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';

const router = express.Router();
const Club = mongoose.model('Club');

router.get("/club", (req, res) => {
    Club.find({}, (err,clubs)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        res.status(200).json(clubs);
    })
})

router.post("/club/create",(req,res)=>{
    const {clubName,chaplainName,studentLeader} = req.body;
    Club.create({ 
        clubName,
        chaplainName,
        studentLeader
        
    },(err,club)=>{
        if(err){
            console.log("something is wrong");
            res.status(400).json({error:err.message});
            return;
        }
        console.log(club);
        res.status(200).json(club);

    });


})

export default router;