import mongoose from 'mongoose'


const orderSchema=new mongoose.Schema({
    userId:{type:String,required:true},
    items:{type:Array,required:true},
    amount:{type:Number,rquired:true},
    address:{type:Object,required:false},
    status:{type:String,default:"food Processing"},
    date:{type:Date,default:Date.now()},
    payment:{type:Boolean,default:false}
})

const orderModel =mongoose.models.order || mongoose.model("orders",orderSchema)

export default orderModel 