import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import OrderList from './components/OrderList';
import OrderForm from './components/OrderForm';
import OrderDetail from './components/OrderDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow p-4 flex justify-between">
          <h1 className="text-xl font-bold text-gray-700">Order Management System</h1>
          <div>
            <Link to="/" className="mr-4 text-blue-500 hover:underline">Orders</Link>
            <Link to="/create" className="text-green-600 hover:underline">Create Order</Link>
          </div>
        </nav>

        <main className="p-4">
          <Routes>
            <Route path="/" element={<OrderList />} />
            <Route path="/create" element={<OrderForm />} />
            <Route path="/orders/:id" element={<OrderDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
