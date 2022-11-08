import '../models/eventModel.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';

const router = express.Router();
const Evt = mongoose.model('Event');

router.get("/",(req,res)=>{
    Evt.find({},(err,events)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        res.status(200).json(events);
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

    const event = Evt.findByIdAndUpdate({_id:id},{...req.body},(err,data)=>{
        if(err){
            res.status(400).json({error: err.message});
            return;
        }
        res.status(200).json(data);
    });

    if(!event){
        return res.status(404).json({error:"No such event"});
}

})


export default router;