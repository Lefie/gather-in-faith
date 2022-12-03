import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';
import requireAuth from '../middleware/requireAuth.mjs'

const router = express.Router();
const Club = mongoose.model('Club');



router.get("/getClubs", (req, res) => {

    Club.find().exec((err,clubs)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        res.status(200).json(clubs);
    })
})


router.use(requireAuth)

router.post("/createClub",(req,res)=>{
    const {
        clubName,
        clubDescription,
        clubDenomination,
        clubAudience} =req.body;

    Club.create({clubName,
        clubDescription,
        clubDenomination,
        clubAudience},(err,club)=>{
            if(err){
                console.log("something is wrong.. have you filled all fields ?");
                res.status(400).json({error:err.message});
                return;
            }
            console.log(club);
            res.status(200).json(club);

        })
})

router.delete("/deleteClub/:id",(req,res)=>{
    const {id} = req.params;
   
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"club not found"})
    }

    Club.findOneAndDelete({_id:id},(err,data)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        console.log("Event to delete");
        res.status(200).json(data);

    });

    
})

router.patch("/updateClub/:id",(req,res)=>{
    
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"club not found"})
    }

     Club.findByIdAndUpdate({_id:id},{...req.body}).exec((err,data)=>{
        if(err){
            res.status(400).json({error: err.message});
            return;
        }
     
        res.status(200).json(data);
        
    });
    
});






export default router;
//all good