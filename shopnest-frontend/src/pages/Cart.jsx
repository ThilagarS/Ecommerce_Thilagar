import { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { convertToINR } from '../utils/formatPrice';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const { fetchCartCount } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    try {
      const res = await api.get('/cart');
      setCartItems(res.data);
    } catch (error) {
      console.error("Error fetching cart", error);
    }
  };

  const updateQuantity = async (id, quantity) => {
    try {
      await api.put(`/cart/${id}?quantity=${quantity}`);
      fetchCartItems();
      fetchCartCount();
    } catch (error) {
      console.error("Error updating quantity", error);
    }
  };

  const removeItem = async (id) => {
    try {
      await api.delete(`/cart/${id}`);
      fetchCartItems();
      fetchCartCount();
    } catch (error) {
      console.error("Error removing item", error);
    }
  };

  const total = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  if (cartItems.length === 0) return <div className="text-center mt-10 text-xl">Your cart is empty. <Link to="/" className="text-blue-600">Go shopping</Link></div>;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3">
          {cartItems.map(item => (
            <div key={item.id} className="flex items-center border-b py-4">
              <img src={item.product.imageUrl} alt={item.product.name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1 ml-4">
                <h3 className="text-xl font-semibold">{item.product.name}</h3>
                <p className="text-gray-600 dark:text-gray-400">{convertToINR(item.product.price)}</p>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">+</button>
                <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700 ml-4">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:w-1/3">
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="flex justify-between mb-4">
              <span>Subtotal</span>
              <span>{convertToINR(total)}</span>
            </div>
            <div className="border-t pt-4 font-bold flex justify-between text-xl">
              <span>Total</span>
              <span>{convertToINR(total)}</span>
            </div>
            <button onClick={() => navigate('/checkout')} className="w-full bg-green-600 text-white py-3 rounded mt-6 hover:bg-green-700">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
