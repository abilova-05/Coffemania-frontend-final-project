import React, { useEffect, useState } from 'react';
import { FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const FloatingCartButton = () => {
  const [cartCount, setCartCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const updateCartCount = () => {
      const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
      const totalItems = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
      setCartCount(totalItems);
      setIsVisible(totalItems > 0);
    };

    updateCartCount();

    const handleCartUpdate = () => {
      updateCartCount();
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    window.addEventListener('storage', handleCartUpdate);

    const interval = setInterval(updateCartCount, 1000);

    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('storage', handleCartUpdate);
      clearInterval(interval);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      onClick={() => navigate('/cart')}
      className="fixed bottom-6 right-6 z-50 lg:hidden"
    >
      <div className="relative">
        <div className="bg-[#4e6e62] text-white rounded-full w-18 h-18 flex items-center justify-center shadow-lg cursor-pointer">
          <FaShoppingCart className="text-xl" />
        </div>
        
        {cartCount > 0 && (
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-md">
            {cartCount > 99 ? '99+' : cartCount}
          </div>
        )}
      </div>
    </div>
  );
};

export default FloatingCartButton;