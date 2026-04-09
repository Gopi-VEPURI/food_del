import { useState, useEffect } from 'react';
import axios from 'axios';


const PrevOrders = () => {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);
  const token = localStorage.getItem('token');

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:4001/api/order/getHistory', {
        headers: { Authorization: `Bearer ${token}` }, 
      });

      console.log("*******", res.data);

      if (res.data.success) {
        setOrders(Array.isArray(res.data.orders) ? res.data.orders : []);
      } else {
        setError('Failed to fetch orders.');
      }
    } catch (err) {
      setError('Something went wrong while fetching orders.');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);
  


  return (
    <div className="OrderContainer">
      {error && <p className="error-message">{error}</p>}

      {Array.isArray(orders) && orders.length === 0 ? (
        <h1>You Have No Previous Orders</h1>
      ) 
      : (
        orders.map((order) => (
          <div key={order._id} className="order-card">
            <h3>Order ID: {order._id}</h3>
            <p>Status: {order.status}</p>
            <p>Amount: ${order.amount}</p>
            <p>Date: {new Date(order.date).toLocaleDateString()}</p>

            <h4>Items:</h4>
            <ul>
              {(order.items || []).map((item, index) => (
                <li key={index}>
                  {item.name} - {item.quantity || 1} x ${item.price}
                </li>
              ))}
              
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default PrevOrders;
