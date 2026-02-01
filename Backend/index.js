import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose';
import stschema from './Models/SSstudents.js';
import stenq from './Models/SSenquiry.js';
const app = express();
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://localhost:27017/schoolspheredb").then(() => {
   console.log('Connected to MongoDB');
}).catch((error) => {
   console.error('MongoDB connection error:', error);
});

// To add record in infostudents database
app.post("/registerstudent/"
,(req,res)=>{
stschema.create(req.body).then(user=>res.json(user)).catch(err=>res.json(err));
})
// to show records in mngstudentrecord from database
app.get("/mngstudentrecord",(req,res)=>{
   stschema.find().then(req=>res.json(req)).catch(err=>res.json(err))
})


// to delete record of product
app.delete("/deletestudrecord/:id",(req,res)=>{
    const id=req.params.id;
    stschema.findByIdAndDelete({_id:id}).then(result=>res.json(result)).catch(err=>res.json(err))
})

// To add record in dataenquiries database 
app.post("/enquirystudent/"
,(req,res)=>{
stenq.create(req.body).then(user1=>res.json(user1)).catch(err=>res.json(err));
})
// To show records in manageenquiry from database
app.get("/studenquiry",(req,res)=>{
   stenq.find().then(req=>res.json(req)).catch(err=>res.json(err))
})



app.listen(5000, () => {
   console.log("Express Server is started.")
})