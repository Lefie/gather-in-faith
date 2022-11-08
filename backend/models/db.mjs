// this file serves as a reference to what the models may look like
//import mongoose from 'mongoose';

//USERS 
/*
- users can create their own username -potentially authenticated too
- password needs to be authenticated 
- a role of whether or not they are a student or a chaplain is required. Final goal will be a drop down menu for them to choose from
- Chplains must have a club. Students can have 0 or 1
- canCreateEvent is based on the role. Default is going to be false.
*/

/*
const User = new mongoose.Schema({
    username : {
    firstname :{type:String,required:true},
    lastname:{type:String,required:true}},
    //password needs authentication
    role : {type:String,required:true},
    club: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Club' }],
    canCreateEvent: false

});
*/

//one or more events hosted by one Christian club
//An event can be removed and after the date, it must be removed
/*
const Event = new mongoose.Schema({
    _id:true,
    eventName : {type:String,required:true},
    date: {type:Date,required:true},
    time: {type:String,required:true},
    contactName: {type:String,required:true},
    contactEmail: {type:String,required:true},
    club: { type: mongoose.Schema.Types.ObjectId, ref: 'Club' }

});
*/

//a Christian club 
//each club must have a chaplain or a student leader
//it has student members that shows a list of students who belong to a certain club
/*
const Club = new mongoose.Schema({
    club : {type:String,required:true},
    chaplain: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    studentLeader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    studentMembers: [User,User],
    event : [Event]
});
*/

