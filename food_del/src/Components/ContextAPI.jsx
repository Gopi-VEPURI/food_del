import axios from 'axios';
import { createContext, useState, useContext } from 'react';
import { useEffect } from 'react';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';


const FoodItemContext = createContext();

export const FoodItemProvider = ({ children }) => {
  const [foodItem, setFoodItem] = useState([]); // Stores items in the cart
  const [buy, setBuy] = useState(false); // Flag for buy now state
  const [orderItems, setOrderItems] = useState([]); // Stores items in the placed order
  const [buyNow, setBuyNow] = useState(false); // Flag for buy now modal state
  const [quantities, setQuantities] = useState({}); // Stores quantities of each item
  const [cartItems, setCartItems] = useState([]);
 // const [itemAdded,setItemAdded]=useState(false)
  const [token,setToken]=useState(null)
  const sendToken = localStorage.getItem('token');


  useEffect(() => {
    const fetchCartData = async () => {
      try {
        const response = await axios.get('http://localhost:4001/api/cart/get', {
          headers: { Authorization: `Bearer ${sendToken}` }
        });
          console.log("response",response.data.data)
       if (response.data.success) {
          setCartItems(response.data.data);
         } else {
           console.log("Error while fetching cart data");
         }
      } catch (error) {
        console.error("Failed to fetch cart data:", error);
      }
    };

    fetchCartData();
  }, [setCartItems]);

  const url = "http://localhost:4001";

  // Handle Buy Now
  const handleBuyNow = () => {
    setBuyNow(true);
  };

  // Handle Cancel action
  const handleCancel = () => {
    setBuyNow(false);
  };

  // Handle placing an order
  const handleOrders = () => {
    const updatedOrderItems = foodItem.map((item) => {
      const key = `${item.category}_${item.id}`;
      const itemQuantity = quantities[key] || 1; 
      return {
        ...item,
        Quantity: itemQuantity, 
      };
    });

    setOrderItems(updatedOrderItems); 
    setFoodItem([]); 
    setBuy(true); 
  };

  // Handle adding items to the cart
  const setFoodItemData = (item) => {
    setFoodItem((prev) => [...prev, item]);
  };

  //decrementingg


  const handleDecrement = (itemId, itemName, category) => {
    const key = `${category}_${itemId}`;
    const token = localStorage.getItem('token');
  
    
    const currentItem = cartItems.find(item => item.foodItem._id === itemId);
    const currentQuantity = currentItem ? currentItem.quantity : 1;
  
    const newQuantity = Math.max(currentQuantity - 1, 1);
  
    
    sendDecrementToBackend(itemId, itemName, category, newQuantity, token);
  
    setCartItems((prevCartItems) =>
      prevCartItems.map((item) =>
        item.foodItem._id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  
    
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [key]: newQuantity,
    }));
  };
  
  const sendDecrementToBackend = async (itemId, itemName, category, newQuantity, token) => {
    try {
      const response = await axios.patch(
        'http://localhost:4001/api/cart/decrease',
        { itemId, itemName, category, newQuantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Backend decrement response:', response);
    } catch (error) {
      console.error("Error decrementing item:", error);
    }
  };
  
  
// incrementinggg

  const handleIncrement = (itemId, itemName, category) => {
    const key = `${category}_${itemId}`;
    const token = localStorage.getItem('token');
  
    
    const currentItem = cartItems.find(item => item.foodItem._id === itemId);
    const currentQuantity = currentItem ? currentItem.quantity : 1;
  
    const newQuantity = currentQuantity + 1;
  
    sendIncrementToBackend(itemId, itemName, category, newQuantity, token);
  
  
    setCartItems((prevCartItems) =>
      prevCartItems.map((item) =>
        item.foodItem._id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  
  
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [key]: newQuantity,
    }));
  
    console.log("itemId", itemId);
    console.log("newQuantity", newQuantity);
  };
  
  const sendIncrementToBackend = async (itemId, itemName, category, newQuantity, token) => {
    console.log("Sending new quantity to backend:", newQuantity);
    try {
      const response = await axios.patch(
        'http://localhost:4001/api/cart/increase',
        { itemId, itemName, category, newQuantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Backend response:', response);
    } catch (error) {
      console.error("Error incrementing item:", error);
    }
  };
  

  

  
  //backend used

const handleRemove = async (itemId) => {
  const key = `${itemId}`;
  const token = localStorage.getItem('token');
  console.log("removing item id", itemId);
  console.log("token", token);

  try {
    const response = await axios.post(
      'http://localhost:4001/api/cart/remove',
      { itemId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log("RRRRRRRRRR", response.data);

    if (response.data.success) {
      const updatedCartItems = cartItems.filter(
        (item) => item.foodItem._id !== itemId
      );

      const updatedFoodItems = foodItem.filter(
        (item) => !(item._id === itemId)
      );

      const updatedQuantities = { ...quantities };
      delete updatedQuantities[key];

      setCartItems(updatedCartItems);
      setFoodItem(updatedFoodItems);
      setQuantities(updatedQuantities);

     // toast.success("Item Remove From Cart")

      //alert('Item removed from cart');
    } else {
      alert(response.data.message || 'Failed to remove item from cart');
    }
  } catch (error) {
    console.error('Error removing item from cart:', error);
    alert('Something went wrong while removing item');
  }
};

  return (
    <FoodItemContext.Provider
      value={{
        foodItem,
        setFoodItemData,
        handleOrders,
        buy,
        setFoodItem,
        setOrderItems,
        orderItems,
        buyNow,
        setBuyNow,
        handleBuyNow,
        handleCancel,
        handleIncrement,
        handleDecrement,
        handleRemove,
         token,
         setToken,
        quantities,
        url,
        cartItems,
        setCartItems,
       // setItemAdded
      
      }}
    >
      {children}
    </FoodItemContext.Provider>
  );
};

export const useFoodItem = () => useContext(FoodItemContext)
