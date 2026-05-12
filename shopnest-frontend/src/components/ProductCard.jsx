import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { convertToINR } from '../utils/formatPrice';

const FALLBACK_IMAGE = 'https://via.placeholder.com/600x400?text=Product+Image';

const ProductCard = ({ product }) => {
  const { user, fetchCartCount } = useAuth();

  const addToCart = async () => {
    if (!user) {
      alert("Please login first");
      return;
    }
    try {
      await api.post(`/cart/${product.id}`);
      fetchCartCount();
      alert("Added to cart");
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transform transition hover:scale-105">
      <img
        src={product.imageUrl || FALLBACK_IMAGE}
        alt={product.name}
        loading="lazy"
        onError={(e) => {
          if (e.currentTarget.src !== FALLBACK_IMAGE) {
            e.currentTarget.src = FALLBACK_IMAGE;
          }
        }}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">{product.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm h-10 overflow-hidden">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <span className="text-xl font-bold text-blue-600">{convertToINR(product.price)}</span>
          <span className="text-sm text-yellow-500">⭐ {product.rating}</span>
        </div>
        <div className="mt-4 flex space-x-2">
          <button onClick={addToCart} className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add to Cart</button>
          <Link to={`/product/${product.id}`} className="flex-1 bg-gray-200 dark:bg-gray-700 text-center py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-600">Details</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
