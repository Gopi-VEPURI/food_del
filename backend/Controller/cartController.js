import foodModel from '../Models/foodmodel.js';
import userModel from '../Models/userModel.js';


// add items to user cart 
const addToCart = async (req, res) => {
  try {
    let userData = await userModel.findOne({ _id: req.body.userId });
    let cartData = userData.cartData || {}; 

    const itemKey = `${req.body.itemId}`;

    
    if (!cartData[itemKey]) {
      cartData[itemKey] = 1;  
    }

    
    await userModel.findByIdAndUpdate(req.body.userId, { cartData });

    res.json({ success: true, message: "Added to Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};


//remove items from user cart



const removeFromCart = async (req, res) => {
  try {
    const { itemId, userId } = req.body;

    const foodItem = await foodModel.findById(itemId);
    if (!foodItem) {
      return res.status(404).json({ success: false, message: "Food item not found" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const cartData = userData.cartData || {};
    const itemKey = foodItem._id;

    if (cartData[itemKey] === undefined) {
      return res.status(400).json({ success: false, message: "Item not found in cart" });
    }

    delete cartData[itemKey];

    await userModel.findByIdAndUpdate(userId, { cartData });

    return res.json({ success: true, message: "Item permanently removed from cart" });

  } catch (error) {
    console.error("Error removing item from cart:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};


//fetch user cart data

const getCart = (req, res) => {
  try {
    userModel.findById(req.body.userId)
      .then(userData => {
        const cartData = userData.cartData;

        const cartItemsPromises = Object.entries(cartData).map(([key, value]) => {
          console.log("!!!!!!",key)
          return foodModel.findById(key)
            .then(foodItem => {
              return { foodItem, quantity: value };
              
            });
        });
    
        Promise.all(cartItemsPromises)
          .then(resolvedCartItems => {
          
            res.json({ success: true, data: resolvedCartItems, message: "Cart items processed" });
          })
          .catch(error => {
            console.log(error);
            res.json({ success: false, message: "Error in fetching cart items" });
          });
      })
      .catch(error => {
        console.log(error);
        res.json({ success: false, message: "Error fetching user data" });
      });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};


//decrementing usinf frontrnd in the backend

const decrementItemQuantity =async(req,res)=>{
  try {
    const userId=req.body.userId;
    const {itemId,newQuantity}=req.body;
    //console.log("_____________________",userId)
    //console.log("Decremented Item",itemName,"Quantity",newQuantity);

    if (!itemId || typeof newQuantity !== 'number' || newQuantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a number >= 0 and itemName is required.',
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const cart = user.cartData || {};
    cart[itemId] = newQuantity;

    await userModel.findByIdAndUpdate(userId, { cartData: cart });

    return res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      cartData: cart,
    });
    
  } catch (error) {
    console.error('❌ Error updating cart item:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
}

// incrementingg using frontend in database

const incrementItemQuantity = async (req, res) => {
  try {
    const userId = req.body.userId;
    const { itemId,newQuantity } = req.body;
   // console.log("+++++++++++++",userId)
    console.log("Incremented Item",itemId,"Quantity",newQuantity)

    if (!itemId || typeof newQuantity !== 'number' || newQuantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a number >= 0 and itemName is required.',
      });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const cart = user.cartData || {};
    cart[itemId] = newQuantity;

    await userModel.findByIdAndUpdate(userId, { cartData: cart });

    return res.status(200).json({
      success: true,
      message: 'Cart updated successfully',
      cartData: cart,
    });
  } catch (error) {
    console.error('❌ Error updating cart item:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};




export {addToCart,removeFromCart,getCart,incrementItemQuantity,decrementItemQuantity}