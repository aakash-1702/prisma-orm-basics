import express from "express";
const app = express();
app.use(express.json());
import dotenv from "dotenv";
import {prisma} from "./lib/prisma.ts";
app.get("/",async (req,res) => {
    res.json({"msg" : "Server Started "});
})

// ___---------------------- Creation of first user

app.post("/api/create-user",async (req,res) => {
    const {name , email} = req.body;
    console.log(name,email);
    try {
        const newUser = await prisma.User.create({
        data : {
            email,
            name
        }
    }); 
    
    return res.json(newUser);
    } catch (error) {
        console.log("Error while creating user",error);
        return res.json({"err" : "Unable to signUp at the moment"})        
    }
})

app.listen(3000,() => {
    console.log(`Server started successfully`);
})