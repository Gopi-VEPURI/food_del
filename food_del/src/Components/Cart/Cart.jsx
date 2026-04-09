import { useFoodItem } from '../ContextAPI';
import './Cart.css';
import { useNavigate } from 'react-router-dom';


const Cart = () => {
  const {
    setBuyNow,
    handleIncrement,
    handleDecrement,
    handleRemove,
    quantities,
    cartItems,
  } = useFoodItem();
  console.log("quantities from context",quantities)

  console.log("cartitems",cartItems)

  const navigate = useNavigate();
 
  const handleBuyNow = () => {
    navigate('/placeOrders/orders', { state: { cartItems, quantities } });
    setBuyNow(true);
    console.log("cartItems  when buyNow clicked-----",cartItems)
  };

  return (
    <div className="cartContainer">
      {cartItems.length === 0 ? (
        <div className="emptyCartMessage">
          <img src="/src/assets/emptycartimage.jpeg" alt="empty cart" />
          <h2>Your Cart Is Empty!</h2>
          <h2>Add Items To Your Cart</h2>
        </div>
      ) : (
        <>

           {cartItems.map((item, index) => {
            const { foodItem, quantity } = item || {};
            console.log("quantity from backend",item.quantity)
          
            if (!foodItem) {
              console.warn(`Skipping item at index ${index}: foodItem is null`, item);
              return null;
            }

            return (
              <div className="cartSection" key={foodItem._id} style={{ display: 'flex' }}>
                <img
                  src={`http://localhost:4001/images/${foodItem.image}`}
                  alt={foodItem.name}
                />

                <div className="carttextBox">
                  <h2>{foodItem.name}</h2>
                  <h1 style={{ fontSize: "4rem" }}>₹{foodItem.price}</h1>
                </div>

                <div className="quantityControls">
                  <button
                    className="decrement"
                    onClick={() =>
                      handleDecrement(foodItem._id,foodItem.category)
                    }
                  >
                    -
                  </button>

                  <h1>{quantity}</h1>

                  <button
                    className="increment"
                    onClick={() =>
                      handleIncrement(foodItem._id,foodItem.category)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="removeButton"
                  onClick={() => handleRemove(foodItem._id)}
                >
                  Remove From Cart
                </button>
              </div>
            );
          })}
        </>
      )}

      <button
        className="addtocartbtn"
        onClick={handleBuyNow}
        disabled={cartItems.length === 0}
      >
        Buy Now
      </button>
    </div>
  );
};

export default Cart;



