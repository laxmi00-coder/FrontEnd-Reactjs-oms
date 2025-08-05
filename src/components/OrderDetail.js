import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const OrderDetail = () => {
  const { id } = useParams(); // Gets ID from the route
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/orders/${id}`);
        setOrder(response.data);
      } catch (err) {
        console.error('Error fetching order:', err);
        setError('Unable to fetch order details.');
      }
    };

    fetchOrder();
  }, [id]);

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  if (!order) {
    return <div className="p-4">Loading order details...</div>;
  }

  return (
    <div className="max-w-xl mx-auto p-4 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">Order Details</h2>
      <div className="mb-2">
        <strong>Order ID:</strong> {order.orderId}
      </div>
      <div className="mb-2">
        <strong>Customer Name:</strong> {order.customerName}
      </div>
      <div className="mb-2">
        <strong>Amount:</strong> ₹{order.orderAmount}
      </div>
      <div className="mb-2">
        <strong>Order Date:</strong> {new Date(order.orderDate).toLocaleString()}
      </div>
      <div className="mb-4">
        <strong>Invoice:</strong>{' '}
        {order.invoiceFileUrl ? (
          <a
            href={order.invoiceFileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            View/Download Invoice
          </a>
        ) : (
          'No invoice available'
        )}
      </div>
      <Link
        to="/"
        className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Back to Orders
      </Link>
    </div>
  );
};

export default OrderDetail;
