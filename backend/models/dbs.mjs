import mongoose, { model, Schema } from 'mongoose';
import validator from 'validator';
import bcrypt from "bcrypt";



const eventSchema = new mongoose.Schema({
    eventName : {type:String,required:true},
    eventDescription:{type:String,required:true},
    startTime: {type:Date,required:true}, //todo: add required true
    endTime: {type:Date,required:true},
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
    fullname:{type:String,required:true,unique:true},
    email:{type:String,
        required:[true,"An email is required"],
        unique:true,
        validate:[validator.isEmail,"Enter a valid email"]
    
    },
    password:{
        type:String, 
        required:[true,"please enter a password"],
        minlength:[6,"Min length is 6"]
    },
    club:{type:Schema.Types.ObjectId,ref:'Club'},
    favEvent:[{type:Schema.Types.ObjectId,ref:'Event'}]
})


//schema for feedback 
const feedbackSchema = new mongoose.Schema({
    event: {type:Schema.Types.ObjectId,ref:'Event',required:true},
    rating:{type:Number,required:true},
    comment: {type:String,required:true},
    isChristian:{type:Boolean,default:false},
    isMember:{type:Boolean,default:false}

});

userSchema.post('save',function(user,next){
    console.log("new user was created and saved",user)
    next();
})

//hash password
userSchema.pre('save',async function(next){
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt)
    next();
})



mongoose.model('Club',clubSchema);
mongoose.model('Event',eventSchema); //collection
mongoose.model('User',userSchema);
mongoose.model('Feedback',feedbackSchema);



