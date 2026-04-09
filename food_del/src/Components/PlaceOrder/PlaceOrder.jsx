import './PlaceOrder.css';
import { useFoodItem } from '../ContextAPI';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

const PlaceOrder = () => {
  const { cartItems, buyNow, quantities } = useFoodItem();
  console.log("ordering items", cartItems)
  const navigate = useNavigate();
  const [proceed, setProceed] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);

  const deliveryCharges = 160;

  const calculateItemTotal = (item) => {
    const quantity = quantities[`${item.foodItem.category}_${item.foodItem._id}`] || 1;
    return item.foodItem.price * quantity;
  };

  const handleProceed = () => {
    const itemTotal = cartItems.reduce((total, item) => {
      return total + calculateItemTotal(item);
    }, 0);
    const finalAmount = itemTotal + deliveryCharges;
    setTotalAmount(finalAmount);
    setProceed(true);
  };

  const handleCancelBtn = () => {
    setProceed(false);
  };

  const calculateTotalQuantity = () => {
    let totalQuantity = 0;
    cartItems.forEach((item) => {
      const quantity = quantities[`${item.foodItem.category}_${item.foodItem._id}`] || 1;
      totalQuantity += quantity;
    });
    return totalQuantity;
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("token");
    const headers = {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    };

    try {
      const res = await axios.post(`http://localhost:4001/api/order/place`, {
        cartItems,
        totalAmount
      }, { headers });

      alert("Order Confirmed");
      navigate('/nav');
    } catch (error) {
      console.error("Order error:", error);
      alert("Order failed. Please try again.");
    }
  };

  return (
    <div className="OrdrContainer" style={{ display: 'flex' }}>
      <div className="items">
        {buyNow && !proceed && (
          <div className="contentContainer">
            <div className="content">
              <h1>You Are Ordering Following Items</h1>
              {cartItems.map((item) => {
                const quantity = quantities[`${item.foodItem.category}_${item.foodItem._id}`] || 1;
                return (
                  <div key={item.foodItem._id} className="contentItem">
                    <img className="contentImage" src={`http://localhost:4001/images/${item.foodItem.image}`} alt={item.foodItem.name || 'Food item'} />
                    <h2>{item.foodItem.name}</h2>
                    <h2>Price: ₹{item.foodItem.price}</h2>
                    <h3>Quantity: {quantity}</h3>
                    <h2>Total: ₹{calculateItemTotal(item)}</h2>
                  </div>
                );
              })}
              <div className="payBtn">
                <button onClick={handleProceed} type="button">Proceed To Pay</button>
              </div>
            </div>
          </div>
        )}

        {proceed && (
          <form onSubmit={placeOrder}>
            <div className="placeorder">
              <div className="contentButtons" style={{ alignItems: 'center' }}>
                <h2>Total No. Of Items: {calculateTotalQuantity()}</h2>

                {/* Delivery Charges and Total Amount Inputs */}
                <div className="paymentSummary" style={{ margin: '1rem 0' }}>
                  <input
                    type="text"
                    value={`Delivery Charges: ₹${deliveryCharges}`}
                    readOnly
                    className="formInput"
                  />
                  <input
                    type="text"
                    value={`Total Amount (including delivery): ₹${totalAmount}`}
                    readOnly
                    className="formInput"
                  />
                </div>

                {/* Payment Form */}
                <div className="paymentForm" style={{ marginBottom: '1rem' }}>
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    required
                    className="formInput"
                  />
                  <input
                    type="text"
                    placeholder="Card Number"
                    maxLength="16"
                    required
                    className="formInput"
                  />
                  <input
                    type="text"
                    placeholder="MM/YY"
                    maxLength="5"
                    required
                    className="formInput"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    maxLength="3"
                    required
                    className="formInput"
                  />
                </div>

                <button type="submit">Pay</button>
                <button type="button" onClick={handleCancelBtn}>Cancel</button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PlaceOrder;
