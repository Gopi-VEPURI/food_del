import express from 'express'
import { addToCart,removeFromCart,getCart,incrementItemQuantity,decrementItemQuantity } from '../Controller/cartController.js'
import authMiddleware from '../middleware/auth.js';

const cartRouter=express.Router();

cartRouter.post("/add",authMiddleware,addToCart);
cartRouter.post("/remove",authMiddleware,removeFromCart);
cartRouter.get("/get",authMiddleware,getCart);
cartRouter.patch("/increase",authMiddleware,incrementItemQuantity);
cartRouter.patch("/decrease",authMiddleware,decrementItemQuantity);
cartRouter.patch("/updateIncrement", authMiddleware, incrementItemQuantity);
cartRouter.patch("/updateDecrement",authMiddleware,decrementItemQuantity)


export default cartRouter;