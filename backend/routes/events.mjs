import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';

const router = express.Router();
const Evt = mongoose.model('Event');
const Club = mongoose.model('Club');

router.get("/",(req,res)=>{

    Evt.find().populate("club").exec((err,events)=>{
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

router.post("/",(req,res)=>{
    const {
        eventName,
        startTime,
        endTime,
        contactName,
        contactEmail,
        club,
    } = req.body;

    console.log(req.body);

    
    Evt.create({ 
        eventName,
        startTime,
        endTime,
        contactName,
        contactEmail,
        club,
    },(err,event)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        res.status(200).json(event);
    } );

})

router.delete('/:id',(req,res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"event not found"})
    }

    const event = Evt.findOneAndDelete({_id:id},(err,data)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        console.log("Event to delete");
        res.status(200).json(data);

    });

    if(!event) { 
        res.status(404).json({message:"event does not exist "});

    }


});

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


export default router;