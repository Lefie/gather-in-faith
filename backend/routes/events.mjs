import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';
import requireAuth from "../middleware/requireAuth.mjs"


const router = express.Router();
const Evt = mongoose.model('Event');


router.use(requireAuth);
router.post("/",(req,res)=>{
    const {
        eventName,
        eventDescription,
        startTime,
        endTime,
        contactName,
        contactEmail,
        club,
    } = req.body;

    console.log(req.body);
    
    Evt.create({ 
        eventName,
        eventDescription,
        startTime,
        endTime,
        contactName,
        contactEmail,
        club,
    },(err,event)=>{
        if(err){
            console.log("oops");
            res.status(400).json({error:err.message});
            return;
        }
        res.status(200).json(event);
    } );

})



router.patch('/:id',(req,res)=>{
    console.log(req.body)
    
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"event not found"})
    }

     Evt.findByIdAndUpdate({_id:id},{...req.body}).populate("club").exec((err,data)=>{
        if(err){
            res.status(400).json({error: err.message});
            return;
        }
     
        res.status(200).json(data);
        
        
    });


})





router.delete('/:id',(req,res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"event not found"})
    }

    Evt.findOneAndDelete({_id:id},(err,data)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        console.log("Event to delete");
        res.status(200).json(data);

    });

});



router.get("/",(req,res)=>{

    Evt.find().populate('club').exec((err,events)=>{
        if (err){
            res.status(400).json({error:err.message});
        }

        res.status(200).json(events);
       events.map((event)=>{
        if(event.club){
            console.log(event.club.clubName);
        }
        });
        
    })
});




export default router;

//all good