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
// Which sites may call this API. Set CLIENT_URL on Railway to your Vercel URL;
// several can be given separated by commas. localhost:3000 is allowed for development.
const allowedOrigins = (process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/+$/, ""))
    .filter(Boolean)
    .concat(["http://localhost:3000"]);

app.use(cors(
    {
        origin: allowedOrigins,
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
    // Exit with an error so the host (Railway) marks the deploy as crashed and retries,
    // instead of reporting a "completed" process that serves nothing.
    console.error("Could not connect to MongoDB:", error.message);
    if (error.reason && error.reason.servers) {
        for (const [host, server] of error.reason.servers) {
            if (server.error) console.error(`  ${host}: ${server.error.message}`);
        }
    }
    process.exit(1);
})

