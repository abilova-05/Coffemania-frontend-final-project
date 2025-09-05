import React, { useEffect, useState } from 'react';
import { FaHeart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const FloatingWishlistButton = () => {
  const [wishlistCount, setWishlistCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const updateWishlistCount = () => {
      const wishlistItems = JSON.parse(localStorage.getItem('wishlistItems') || '[]');
      const totalItems = wishlistItems.length;
      setWishlistCount(totalItems);
      setIsVisible(totalItems > 0);
    };

    updateWishlistCount();

    const handleWishlistUpdate = () => {
      updateWishlistCount();
    };

    window.addEventListener('wishlistUpdated', handleWishlistUpdate);
    window.addEventListener('storage', handleWishlistUpdate);

    const interval = setInterval(updateWishlistCount, 1000);

    return () => {
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
      window.removeEventListener('storage', handleWishlistUpdate);
      clearInterval(interval);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div 
      onClick={() => navigate('/wishlist')}
      className="fixed bottom-10 right-8 z-50 lg:hidden"
    >
      <div className="relative">
        <div className="bg-pink-500 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg cursor-pointer">
          <FaHeart className="text-xl" />
        </div>
        
        {wishlistCount > 0 && (
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold shadow-md">
            {wishlistCount > 99 ? '99+' : wishlistCount}
          </div>
        )}
      </div>
    </div>
  );
};

export default FloatingWishlistButton;