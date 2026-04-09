import userModel from "../Models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt"
import validator from "validator"

// user log in

const loginUser =async (req,res)=>{
    const {name ,email,password} = req.body;
    console.log(req.body.name , req.body.email,req.body.password)

    try {
        const user = await userModel.findOne({email});
        if(!user){
            res.json({success:false,message:"User Doesn't Exists"})
        }

        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            return res.json({success:false,message:"Invalid Credentials"})
        }
        const token =createToken(user._id);
        res.json({success:true,token})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }

}

const JWT_SECRET = 'random#secret'

const createToken=(id)=>{

    //to check is token creating successfully use console
   // console.log(JWT_SECRET)
    return jwt.sign({id},JWT_SECRET)
}


// register User

const registerUser = async (req,res) =>{
const {name,email,password}=req.body;
try {
    const exists =await userModel.findOne({email})
    if(exists){
        return res.json({success : false,message:"User Already Exists"})
    }

//        vadidating  email format and strong password

    if(!validator.isEmail(email)){
        return res.json({success : false,message:"Please Enter Valid Email"})
    }
    if(password.length<8){
        return res.json({success : false,message:"Please Enter A Strong Password"})
    }

    //    hashing user password

    const salt = await bcrypt.genSalt(10)

    const hashedPassword = await bcrypt.hash(password,salt);


    const newUser = new userModel({
        name : name,
        email : email,
        password : hashedPassword
    })
    const user =await newUser.save()

    const token = createToken(user._id)
     res.json({success:true,token})
} catch (error) {
    console.log(error);
    res.json({success:false,message:"Error"});
}
}


// to get user details
const getUserDetails = async (req, res) => {
    //const userId = req.user.id;
    const token = req.header('Authorization')?.replace('Bearer ', ''); 
     console.log("___________",token)
        if(!token){
            res.json({success:false,message:"unAuthorized token"})
            console.log(error)
        }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);

        const user = await userModel.findById(decoded.id).select('name email');

        if (!user) {
            return res.json({ success: false, message: "Failed to find user" });
        }

        return res.json({
            success: true,
            data: {
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "Error finding user details" });
    }
};


export  {loginUser,registerUser,getUserDetails}

