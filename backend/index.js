import 'dotenv/config';
import express from 'express';

import connectToDB from './utils/db.js';
import userRouter from './routes/user.router.js';
import listingRouter from './routes/listing.router.js';
import path from "path"
import { fileURLToPath } from 'url';


const app =express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

app.use("/users",userRouter);
app.use("/listing",listingRouter);

app.listen(5000,()=>{
    console.log("Server started at port 5000");
    connectToDB();
})
