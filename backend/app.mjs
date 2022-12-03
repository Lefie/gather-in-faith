import express from 'express';
import * as dotenv from 'dotenv';
import mongoose from 'mongoose';
import eventRouter  from './routes/events.mjs';
import clubRouter from './routes/clubs.mjs';
import userRouter from './routes/users.mjs';
import feedbackRouter from './routes/feedback.mjs';
import cors from "cors";



dotenv.config(); // process.env -> now it has keys and values defined in .env file
const app = express();

//some middleware
app.use(cors(
    {
        origin: ["https://gatherinfaith-frontend.herokuapp.com"],
    }
));

app.use(express.json());

// app.use((req,res,next)=>{
//     console.log(req.method, req.path)
//     next();
// });


app.use('/api/user',userRouter)
app.use('/api/event', eventRouter)
app.use('/api/club',clubRouter)
app.use('/api/feedback',feedbackRouter)




mongoose.connect(process.env.MG_URI)
.then(()=>{
    app.listen(process.env.PORT || 4000,()=>{
        console.log("Connected", process.env.PORT)
    });

})
.catch((error)=>{
    console.log("Bad news");
    console.log(error)
})

