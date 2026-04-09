import express from "express";
import  {userAddress,getUserAddress } from "../Controller/addressController.js";

const userAddressRouter = express.Router()
userAddressRouter.post("/address",userAddress);
userAddressRouter.get("/getaddress",getUserAddress)





export default userAddressRouter