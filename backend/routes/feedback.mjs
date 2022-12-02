import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';
import requireAuth from '../middleware/requireAuth.mjs';

const router = express.Router();
const Feedback = mongoose.model('Feedback');

router.use(requireAuth);

router.get("/getFeedback",(req,res)=>{
    Feedback.find({}).populate('event').exec((err,feedback)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        res.status(200).json(feedback);
    })
})


router.post("/createFeedback",(req,res)=>{
    const {event,rating,comment,isChristian,isMember} = req.body;
    Feedback.create({event,rating,comment,isChristian,isMember},(err,feedback)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        res.status(200).json(feedback);
    })
   
})

router.delete("/deleteFeedback/:id",(req,res)=>{
    const {id} = req.params;
   
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"club not found"})
    }

    Feedback.findOneAndDelete({_id:id},(err,data)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        console.log("Feedback to delete");
        res.status(200).json(data);

    });

    
})

router.patch("/updateFeedback/:id",(req,res)=>{
    
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"feedback not found"})
    }

    Feedback.findByIdAndUpdate({_id:id},{...req.body}).exec((err,data)=>{
        if(err){
            res.status(400).json({error: err.message});
            return;
        }
     
        res.status(200).json(data);
        
    });
    
});




export default router;
//good