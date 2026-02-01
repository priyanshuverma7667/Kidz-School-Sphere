import mongoose from 'mongoose'

const studentInfoSchema = new mongoose.Schema({
    sname:String,
    sage:Number,
    sgender:String,
    smobile:String,
    semail:String,
    sclass:String
})

const stschema = mongoose.model("infostudents",studentInfoSchema)

export default stschema;