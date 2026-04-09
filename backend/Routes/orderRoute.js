import express from 'express'
import authMiddleware from '../middleware/auth.js';
import { placeOrder,orderHistory,getAllOrders} from '../Controller/orderController.js'

const orderRouter=express.Router();


orderRouter.post("/place",authMiddleware,placeOrder)
orderRouter.get("/getOrders",getAllOrders)
orderRouter.get("/getHistory",authMiddleware,orderHistory)

export default orderRouter;