import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { convertToINR } from '../utils/formatPrice';

const FALLBACK_IMAGE = 'https://via.placeholder.com/800x600?text=Product+Image';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { user, fetchCartCount } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (error) {
        console.error("Error fetching product", error);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await api.post(`/cart/${product.id}`, null, { params: { quantity } });
      fetchCartCount();
      alert("Added to cart");
    } catch (error) {
      console.error("Error adding to cart", error);
    }
  };

  if (!product) return <div>Loading...</div>;

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="md:w-1/2">
        <img
          src={product.imageUrl || FALLBACK_IMAGE}
          alt={product.name}
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE;
            }
          }}
          className="w-full rounded-lg shadow-lg"
        />
      </div>
      <div className="md:w-1/2">
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
        <p className="text-2xl text-blue-600 font-bold mb-4">{convertToINR(product.price)}</p>
        <p className="text-gray-700 dark:text-gray-300 mb-6">{product.description}</p>
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Features:</h3>
          <p className="text-gray-600 dark:text-gray-400">{product.features}</p>
        </div>
        <div className="flex items-center gap-4 mb-6">
          <label>Quantity:</label>
          <input 
            type="number" 
            min="1" 
            value={quantity} 
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="border p-2 w-20 rounded dark:bg-gray-700 dark:border-gray-600"
          />
        </div>
        <button onClick={addToCart} className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 w-full md:w-auto">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
