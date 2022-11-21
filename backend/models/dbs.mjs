import mongoose, { model, Schema } from 'mongoose';


const eventSchema = new mongoose.Schema({
    eventName : {type:String,required:true},
    eventDescription:{type:String},
    startTime: {type:Date}, //todo: add required true
    endTime: {type:Date},
    contactName: {type:String,required:true},
    contactEmail:{type:String,required:true},
    club:{type:Schema.Types.ObjectId,ref:'Club',required:true} //TODO : once CLUB schema is created, this will be a reference to club

});

const clubSchema = new mongoose.Schema({
    clubName: {type:String,required: true},
    clubDescription:{type:String},
    clubDenomination:{type:String},
    clubAudience:{type:String,enum:['undergraduate','graduate','undergrads and grads'],required:true}
});

const userSchema = new mongoose.Schema({
    userType:{type:String,enum:['chaplain','student','student leader'],required:true},
    fullname:{type:String,required:true},
    email:{type:String},
    password:{type:String, required:true},
    club:{type:Schema.Types.ObjectId,ref:'Club'},
})

//schema for feedback 
const feedbackSchema = new mongoose.Schema({
    event: {type:Schema.Types.ObjectId,ref:'Event',required:true},
    rating:{type:Number,required:true},
    comment: {type:String,required:true},
    isChristian:{type:Boolean,default:false},
    isMember:{type:Boolean,default:false}

});



mongoose.model('Club',clubSchema);
mongoose.model('Event',eventSchema); //collection
mongoose.model('User',userSchema);
mongoose.model('Feedback',feedbackSchema);

