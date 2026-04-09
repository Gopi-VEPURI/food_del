import mongoose from "mongoose";

const addressSchema= new mongoose.Schema({
    name:{type:String},
    fatherName:{type:String},
    doorNo :{type:Number},
    landMark:{type:String},
    street :{type:String},
    city:{type:String},
    district:{type:String},
    state:{type:String},
    pincode:{type:Number},
    mobileNo:{type:Number},
    cartData :{type :Object,default:{}}
},{minimize : false});

const addressModel=mongoose.models.address || mongoose.model("address",addressSchema);

export default addressModel

