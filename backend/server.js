import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import foodRouter from "./Routes/foodRoutes.js";
import userRouter from "./Routes/userRoute.js";
import userAddressRouter from "./Routes/addressRoute.js";
import 'dotenv/config'
import cartRouter from "./Routes/cartRoute.js";
import orderRouter from "./Routes/orderRoute.js";

const app=express()
const PORT =4001

app.use(express.json())
app.use(cors())

connectDB();

// api end point

app.use("/api/food",foodRouter)
//to see the image in the browser
app.use("/images",express.static('Uploads'))
app.use("/api/user",userRouter)
app.use("/api/address",userAddressRouter)
app.use("api/getaddress",userAddressRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

app.get("/",(req,res)=>{
    res.send("API working")
})


app.listen(PORT,()=>{
    console.log(`Server started on ${PORT}`)
})

