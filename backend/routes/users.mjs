import '../models/dbs.mjs';
import mongoose from 'mongoose';
import express, { application } from 'express';
import jwt from 'jsonwebtoken'
import bcrypt from "bcrypt";
//import requireAuth from "../middleware/requireAuth.mjs"

const router = express.Router();
const User = mongoose.model('User');

const createToken = (_id) =>{
    return jwt.sign({ _id },process.env.SECRET,{expiresIn:"1d"})

}



router.post("/signup",(req,res)=>{
    const {userType,fullname,email,password,club} = req.body;
    //TODO : some input validation stuff
    if(!fullname || !email || !password){
        res.status(400).json({error:"all fields must be filled"})
    }

    User.create({userType,fullname,email,password,club},(err,user)=>{
        if(err){
            res.status(400).json({error:err.message});
        }
        const token = createToken(user._id);
        res.status(200).json({user,token});
    });
})

router.post('/login',(req,res)=>{
    const {email,password} = req.body;
    if(!email||!password){
        res.status(400).json({error:"all fields must be filled"})
    }

    User.findOne({email},(err,user)=>{
     
        //more authentication
        if(err){
            res.status(400).json({error:err.message});
        }

        //check password
       bcrypt.compare(password,user.password,(err,result)=>{
        if(err){
            return res.status(400).json({err:"Incorrect password"})
        }
        console.log("Login success");

       })
      
       const token = createToken(user._id);
       
       console.log(token);
       res.status(200).json({user,token})

    
    })

})


//router.use(requireAuth);

router.get("/getUsers",(req,res)=>{
    User.find().populate("club").populate("favEvent").exec((err,users)=>{
        if (err){
            res.status(400).json({error:err.message});
        }

        res.status(200).json(users);
       users.map((user)=>{
        if(user.club){
            console.log(user.club.clubName);
        }
        });
        
    })
})

router.get("/getUser/:id",(req,res)=>{
    const userId = req.params.id; // the user that we want to update 
   if(!mongoose.Types.ObjectId.isValid(userId)){
    return res.status(404).json({error:"user not found"});

    }

    User.findById({_id:userId}).populate('club').populate({
        path: 'favEvent',
        model:'Event',
        populate:{
            path: 'club',
        model:"Club"}
    
    }).exec((err,user)=>{
        if (err){
            res.status(400).json({error:err.message});
        }

        res.status(200).json(user);
    })


})


router.patch("/updateUser/:id",(req,res)=>{
   const userId = req.params.id; // the user that we want to update 
   if(!mongoose.Types.ObjectId.isValid(userId)){
    return res.status(404).json({error:"user not found"});
    
    }

    let {password} = req.body;
    if(password){
        bcrypt.genSalt(10,(err,salt)=>{
            bcrypt.hash(password,salt,(err,hash)=>{
                if(err){
                    res.status(401).json({error:"error generating hash"});
                    return;
                }
                req.body.password = hash;


                User.findByIdAndUpdate({_id:userId},{...req.body}).populate("club").exec(
                    (err,data)=>{
                        if(err){
                            res.status(400).json({error: err.message});
                            return;
                        }
            
                        res.status(200).json(data);
                    }
                )
                
            })
        })
      
    }

})


router.delete("/deleteUser/:id",(req,res)=>{
    const {id} = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:"user not found"})
    }

     User.findOneAndDelete({_id:id},(err,data)=>{
        if(err){
            res.status(400).json({error:err.message});
            return;
        }
        console.log("User to delete");
        res.status(200).json(data);

    });
})

router.post("/addFav",(req,res)=>{
    const {fullname,favEvent} = req.body;
    console.log(fullname,favEvent)
    User.findOneAndUpdate({fullname},{favEvent}).exec((err,user)=>{
        if(err){
            res.status(400).json(err.message);
            return;
        }
        
        res.status(200).json(user)
        
    })
 
})



export default router;



/*Testing
 "userType": "student",
    "fullname": "Orange Juice",
    "email": "orangejuice@gmail.com",
    "password": "qw2112i",
    "club":null


*/

//all good
