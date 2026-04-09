import orderModel from "../Models/orderModel.js";
import userModel from "../Models/userModel.js"
import Stripe from 'stripe'



const stripe= new Stripe(process.env.STRIPE_SECRET_KEY)

const placeOrder =async (req,res) => {

    // console.log("req bodiiiiiiiiiii",req.body.cartItems)
    const cart = req.body.cartItems
    cart.forEach(item => console.log('------------',item.foodItem))
    const newOrder= new orderModel({
                     userId:req.body.userId,
                        items:cart.map(item => item.foodItem),
                        amount:req.body.totalAmount,
                        date:Date.now()

                    }
                )

            try {
                 await newOrder.save();
                 res.json({success:true,message:"ordered Successfully"})
            } catch (error) {
                console.log(error);
                res.json({success:false,message:"Failed To Order"})
            }
}

const orderHistory = async (req,res) => {
  //  console.log("order History.....",req.body)
    const userId=req.body.userId;
  try{
    const orders=(await orderModel.find({userId}));
   // console.log(orders);

    //console.log('orders-----------',orders)
    if(orders.length===0){
        res.json({success:false,message:"No Orders Found For This User"});
    }
    res.json({success:true,orders})
   // console.log("orders...",orders)
}catch(error){
    console.log(error);
    res.json({success:false,message:"error"})
}
}


const getAllOrders = async (req, res) => {
  //  console.log(req.body);
    try {
        const orders = await orderModel.find().sort({ date: -1 }); // Optional: sort by most recent
        res.json({ success: true, data: orders });
       // console.log("########################",orders)
    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ success: false, message: "Failed to retrieve orders" });
    }
};

export {placeOrder,orderHistory,getAllOrders}

// const frontend_url="http://localhost:5173"
//         try {
//             const newOrder= new orderModel({
//                 userId:req.body.userId,
//                 items:req.body.items,
//                 amount:req.body.amount,
//                 address:req.body.address
//             })
//             await newOrder.save();
//             await userModel.findByIdAndUpdate(req.body.userId,{cartData:{}});
            
//             const line_items=req.body.items.map((item)=>({
//                 price_data:{
//                     currency:"inr",
//                     product_data :{
//                     name:item.name
//                 },
//                 unit_amount:item.price*100*80
//                 },
//                 quantity:item.quantity
//             }))

//             line_items.push({
//                 price_data:{
//                     currency:"inr",
//                     product_data:{
//                         name:"Delivery Charges"
//                     },
//                     unit_amount:2*100*80
//                 },
//                 quantity:1
//             })


//             const session = await stripe.checkout.sessions.create({
//                 line_items:line_items,
//                 mode:"payment",
//                 success_url:`${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
//                 cancel_url:`${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
//             })
//             res.json({success:true,session_url:session.url})
//         } catch (error) {
//             console.log(error);
//             res.json({success:false,message:"Error"})
            
//         }