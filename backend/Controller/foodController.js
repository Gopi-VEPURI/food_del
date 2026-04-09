import { log } from "console";
import foodModel from "../Models/foodmodel.js";
import fs from "fs";


//to add food item
 const addFood = async (req,res)=>{
    
   let image_fileName = `${req.file.filename}`;

    const food = new foodModel({
        image : image_fileName,
        name:req.body.name,
        price:req.body.price,
        category:req.body.category,
        description :req.body.description
    })
    try{
        await food.save();
        res.json({success:true,message:"Food Item Added"})
    }
    catch(error){
        console.log(error);
        res.json({success:false,message:"Error While Adding"})
    }

 }  

const foodListByCategory = async (req, res) => {
    const { category } = req.query; 
    try {
        
      const foods = await foodModel.find({ category });
      
      res.json({ success: true, data: foods });
      
    } catch (error) {
      console.log(error);
      res.json({ success: false, message: "Error while fetching food items by category" });
    }
  };


  //  fooditem by Name

  const itemByName = async (req, res) => {
    try {
      const { name } = req.query;
      console.log("item in the Query.....", name);
  
      if (!name || name.trim() === '') {
        return res.status(400).json({ success: false, message: "No item name provided" });
      }
  
      
      const foods = await foodModel.find({
        name: { $regex: new RegExp(name, 'i') }
      });
  
    
      if (foods.length === 0) {
        return res.status(404).json({ success: false, message: "No matching food found" });
      }
  
      return res.status(200).json({ success: true, data: foods });
  
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, message: "Server Error" });
    }
  };

  
//getAllItems

 const foodList=async (req,res) => {
    try {
        const foods= await foodModel.find({});
        res.json({success:true,data:foods})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
 };


// to remove food item
const removeFood=async (req,res) => {
   try {
    const food =await foodModel.findById(req.body.id)
    fs.unlink(`Uploads/${food.image}`,()=>{})
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({success:true,message:"Food Removed"})
    
   } catch (error) {
    console.log(error)
    if (!res.headersSent) {
        res.json({ success: false, message: "Error while removing food" });
    }
   }
    
}
 export {addFood,foodList,removeFood,foodListByCategory,itemByName}