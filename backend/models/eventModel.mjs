import mongoose, { model, Schema } from 'mongoose';

const eventSchema = new mongoose.Schema({
    eventName : {type:String,required:true},
    startTime: {type:Date,required:true},
    endTime: {type:Date,required:true},
    contactName: {type:String,required:true},
    contactEmail:{type:String,required:true},
    club:{type:String,required:true} //TODO : once CLUB schema is created, this will be a reference to club

});

mongoose.model('Event',eventSchema); //collection
