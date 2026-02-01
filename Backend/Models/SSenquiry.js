import mongoose from 'mongoose'

const studentEnquirySchema = new mongoose.Schema({
    sname: { type: String, required: true },
    semail: { type: String, required: true, unique: true },
    smobile: { type: String, required: true },
    smessage:{type: String,required:true}
});

const stenq = mongoose.model("dataenquiries",studentEnquirySchema);


export default stenq;