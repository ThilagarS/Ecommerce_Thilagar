import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const navigate = useNavigate();
  const { fetchCartCount } = useAuth();

  const handleOrder = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orders', { shippingAddress, paymentMethod });
      alert("Order placed successfully!");
      fetchCartCount();
      navigate('/');
    } catch (error) {
      alert("Error placing order. Please make sure cart is not empty.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>
      <form onSubmit={handleOrder}>
        <div className="mb-4">
          <label className="block mb-2">Shipping Address</label>
          <textarea 
            className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600" 
            rows="3"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            required
          ></textarea>
        </div>
        <div className="mb-6">
          <label className="block mb-2">Payment Method</label>
          <select 
            className="w-full border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option>Credit Card</option>
            <option>PayPal</option>
            <option>Cash on Delivery</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 font-bold text-lg">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
