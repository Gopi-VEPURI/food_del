// // // import React from 'react'
// // // import './orders.css'

// // // const Orders = () => {
// // //   return (
// // //     <div>orders</div>
// // //   )
// // // }

// // // export default Orders


// // import React, { useEffect, useState } from 'react';
// // import axios from 'axios';
// // import { toast } from 'react-toastify';
// // import './orders.css'; // Create and style this CSS file accordingly

// // const Orders = ({ url }) => {
// //   const [orders, setOrders] = useState([]);

// //   const fetchOrders = async () => {
// //     try {
// //       const response = await axios.get(`${url}/api/order/getOrders`);
// //       console.log("_____________________________________",response.data)
// //       if (response.data.success) {
// //         setOrders(response.data.data);
// //         // console.log("rrrrrrrrrrrrrrrrrrrrr",response.data.data)
// //       } else {
// //         toast.error('Failed to fetch orders');
// //       }
// //     } catch (error) {
// //       toast.error('An error occurred while fetching orders');
// //       console.log("gcjhkhsjhdsk",error)
// //     }
// //   };

// //   useEffect(() => {
// //     fetchOrders();
// //   }, []);

// //   return (
// //     <div className="order-list">
// //       <p>All Orders</p>
// //       <div className="order-table">
// //         <div className="order-table-header">
// //           <b>Order ID</b>
// //           <b>Customer</b>
// //           <b>Items</b>
// //           <b>Total Price</b>
// //           <b>Status</b>
// //         </div>
// //         {orders.map((order, index) => (
// //           <div key={index} className="order-table-row">
// //             <p>{order._id}</p>
// //             <p>{order.customerName || 'N/A'}</p>
// //             <p>
// //               {order.items.map((item, i) => (
// //                 <div key={i}>
// //                   {item.name} x {item.quantity}
// //                 </div>
// //               ))}
// //             </p>
// //             <p>${order.totalPrice}</p>
// //             <p>{order.status}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Orders;



// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import './orders.css';

// const Orders = ({ url }) => {
//   const [orders, setOrders] = useState([]);

//   const fetchOrders = async () => {
//     try {
//       const response = await axios.get(`${url}/api/order/getOrders`);
//       console.log(response.data)
//       if (response.data.success) {
//         setOrders(response.data.data);
//       } else {
//         toast.error('Failed to fetch orders');
//       }
//     } catch (error) {
//       toast.error('An error occurred while fetching orders');
//       console.error(error);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   return (
//     <div className="order-list">
//       <p>All Orders</p>
//       <div className="order-table">
//         <div className="order-table-header">
//           <b>Order ID</b>
//           <b>User ID</b>
//           <b>Items</b>
//           <b>Total Amount</b>
//           <b>Date</b>
//         </div>
//         {orders.map((order) => (
//   <div key={order._id} className="order-table-row">
//     <p>{order._id}</p>
//     <p>{order.userId || 'N/A'}</p>
//     <div className="order-items">
//       {order.items && order.items.length > 0 ? (
//         order.items.map((item) => (
//           <div key={order._id + item.name} className="order-item">
//             <img
//               src={`${url}/images/${item.image}`}
//               alt={item.name}
//               className="order-item-image"
//             />
//             <span>{item.name} x {item.quantity}</span>
//           </div>
//         ))
//       ) : (
//         <p>No items</p>
//       )}
//     </div>
//     <p>${order.amount}</p>
//     <p>{new Date(order.date).toLocaleString()}</p>
//   </div>
// ))}

//       </div>
//     </div>
//   );
// };

// export default Orders;



import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './orders.css';

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/order/getOrders`);
      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error('Failed to fetch orders');
      }
    } catch (error) {
      toast.error('An error occurred while fetching orders');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-container">
      <h2>All Orders</h2>
      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <div className="order-header">
          <span><strong>Date:</strong> {new Date(order.date).toLocaleString()}</span>
            <span><strong>Order ID:</strong> {order._id}</span>
            <span><strong>User ID:</strong> {order.userId}</span>
          </div>
          <div className="order-items">
            <strong>Items:</strong>
            <div className="order-items-list">
              {order.items && order.items.length > 0 ? (
                order.items.map((item) => (
                  <div key={order._id + item.name} className="order-item">
                    <img
                      src={`${url}/images/${item.image}`}
                      alt={item.name}
                      className="order-item-image"
                    />
                    <div className="order-item-details">
                      <span>{item.name}</span>
                      <span>Qty: {item.quantity}</span>
                      
                    </div>
                  </div>
                ))
              ) : (
                <p>No items</p>
              )}
            </div>
          </div>
          <div className="order-footer">
            <strong>Total Amount : </strong> {order.amount}rs
            <strong>Payment : </strong>{order.payment}
            <strong>Status : </strong>{order.status}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
