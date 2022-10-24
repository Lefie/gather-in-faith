import mongoose from 'mongoose';

const Chaplain = new mongoose.Schema({

    username : {type:String,required:true},
    password : {type: Number,required:true},
    role : {type:String,required:true},
    club:Club.club

});

const Student = new mongoose.Schema({

    username : {type:String,required:true},
    password : {type: Number,required:true},
    role : {type:String,required:true},
    club:{type:String,required:true}

});

const Club = new mongoose.Schema({
    club : {type:String,required:true},
    leader:[Chaplain],
    studentMembers: [Student],
    event : [Event],

});

const Event = new mongoose.Schema({
    eventName : {type:String,required:true},
    date: {type:String,required:true},
    time: {type:String,required:true},
    contactPerson: Chaplain,
    contactEmail: {type:String,required:true}

});