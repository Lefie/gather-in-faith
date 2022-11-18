import mongoose, { model, Schema } from 'mongoose';


const eventSchema = new mongoose.Schema({
    eventName : {type:String,required:true},
    startTime: {type:Date}, //todo: add required true
    endTime: {type:Date},
    contactName: {type:String,required:true},
    contactEmail:{type:String,required:true},
    club:{type:Schema.Types.ObjectId,ref:'Club'} //TODO : once CLUB schema is created, this will be a reference to club

});

const clubSchema = new mongoose.Schema({
    clubName: {type:String,required: true},
    chaplainName : {type:String,required:true}, //TODO : once user schema is created, it will be a user
    studentLeader: {type:String,required:true}, // Same TODO as the last one'
    //a list of events.
    //a list of students
});

mongoose.model('Club',clubSchema);
mongoose.model('Event',eventSchema); //collection

