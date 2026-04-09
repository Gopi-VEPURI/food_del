// import mongoose from "mongoose";


//  export const connectDB=async ()=>{
//     await mongoose.connect('mongodb://localhost:27017')
//     .then(()=>console.log("DB Connected"));
    
// }



// const express = require('express');
// const { default: mongoose } = require('mongoose');
// const app = express()

// mongo_url ='mongodb+srv://vepurigopi112000:gopi@cluster0.1g5sjow.mongodb.net/Food_del?retryWrites=true&w=majority&appName=Cluster0'
// mongoose.connect(mongo_url)


// app.listen(4001,()=>{
//     console.log('server is running port number 4001')
// })



import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://vepurigopi112000:Gopi@31145@cluster0.1g5sjow.mongodb.net/?appName=Cluster0');
    console.log("🟢 MongoDB Atlas Connected");
  } catch (error) {
    console.error("🔴 Connection error:", error.message);
  }
};

//mongodb+srv://vepurigopi112000:gopi@cluster0.1g5sjow.mongodb.net/Food_del?retryWrites=true&w=majority&appName=Cluster0
