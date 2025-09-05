import React, { useState, useEffect } from 'react';
import { FaHeart, FaShoppingCart, FaTrash, FaArrowLeft, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Float_cart from '../components/Float_cart';


const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const navigate = useNavigate();

   const dispatchCartUpdate = () => {
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

   useEffect(() => {
    const savedWishlist = localStorage.getItem('wishlistItems');
    if (savedWishlist) {
      setWishlistItems(JSON.parse(savedWishlist));
    }
    setIsLoading(false);
  }, []);

   useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

   const isLoggedIn = () => {
    return localStorage.getItem("isLoggedIn") === "true";
  };

   const removeFromWishlist = (itemId, itemName) => {
    setWishlistItems(prevItems =>
      prevItems.filter(item => !(item.id === itemId && item.name === itemName))
    );
    alert(`"${itemName}" favorilerden silindi!`);
  };

   const clearWishlist = () => {
    if (window.confirm('Bütün favorileri temizlemek istediğinize eminsiniz?')) {
      setWishlistItems([]);
      alert('Favoriler temizlendi!');
    }
  };

   const openSizeModal = (item) => {
    if (!isLoggedIn()) {
      navigate("/login", { 
        state: { 
          from: "cart",
          item: item,
          message: "Sepete ürün eklemek için giriş yapın"
        } 
      });
      return;
    }

     if (item.sizes && Object.keys(item.sizes).length > 0) {
      setSelectedItem(item);
      setSelectedSize("");
      setShowSizeModal(true);
    } else {
       handleCartDirect(item);
    }
  };

   const handleCartDirect = (item) => {
    const existingCart = JSON.parse(localStorage.getItem('cartItems') || '[]');

     const getItemKey = (cartItem) =>
      `${cartItem.id}-${cartItem.name}-nosize`;

    const newKey = getItemKey(item);

     const existingIndex = existingCart.findIndex(
      (cartItem) => getItemKey(cartItem) === newKey
    );

    if (existingIndex !== -1) {
       existingCart[existingIndex].quantity += 1;
      existingCart[existingIndex].totalPrice =
        (existingCart[existingIndex].price || 0) *
        existingCart[existingIndex].quantity;

      alert(
        `"${item.name}" sepetinde miktarı artırıldı! (${existingCart[existingIndex].quantity})`
      );
      
      localStorage.setItem('cartItems', JSON.stringify(existingCart));
     } else {
       const cartItem = {
        ...item,
        quantity: 1,
        selectedSize: null,
        currentPrice: item.price || 0,
        totalPrice: item.price || 0,
        addedAt: new Date().toISOString(),
      };
      existingCart.push(cartItem);

      alert(`"${item.name}" sepete eklendi!`);
      
      localStorage.setItem('cartItems', JSON.stringify(existingCart));
      
       dispatchCartUpdate();
    }
  };

   const handleCartWithSize = () => {
    if (!selectedSize) {
      alert("Lütfen boyut seçin!");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem('cartItems') || '[]');

     const getItemKey = (cartItem) =>
      `${cartItem.id}-${cartItem.name}-${cartItem.selectedSize || 'nosize'}`;

    const newKey = `${selectedItem.id}-${selectedItem.name}-${selectedSize}`;

     const existingIndex = existingCart.findIndex(
      (cartItem) => getItemKey(cartItem) === newKey
    );

    if (existingIndex !== -1) {
       existingCart[existingIndex].quantity += 1;
      existingCart[existingIndex].totalPrice =
        (existingCart[existingIndex].currentPrice || 0) *
        existingCart[existingIndex].quantity;

      alert(
        `"${selectedItem.name}" (${selectedSize.toUpperCase()}) sepetinde miktarı artırıldı! (${existingCart[existingIndex].quantity})`
      );
      
      localStorage.setItem('cartItems', JSON.stringify(existingCart));
     } else {
       const cartItem = {
        ...selectedItem,
        quantity: 1,
        selectedSize,
        currentPrice: selectedItem.sizes[selectedSize] || 0,
        totalPrice: selectedItem.sizes[selectedSize] || 0,
        addedAt: new Date().toISOString(),
      };
      existingCart.push(cartItem);

      alert(
        `"${selectedItem.name}" (${selectedSize.toUpperCase()}) sepete eklendi!`
      );
      
      localStorage.setItem('cartItems', JSON.stringify(existingCart));
      
       dispatchCartUpdate();
    }

     setShowSizeModal(false);
    setSelectedItem(null);
    setSelectedSize("");
  };

   const closeSizeModal = () => {
    setShowSizeModal(false);
    setSelectedItem(null);
    setSelectedSize("");
  };

   const formatPrice = (item) => {
    if (item.sizes) {
      const prices = Object.values(item.sizes).filter((price) => price > 0);
      if (prices.length > 0) {
        const smallestPrice = Math.min(...prices);
        return { value: smallestPrice, from: true };
      }
    } else if (item.price && item.price > 0) {
      return { value: item.price, from: false };
    }
    return null;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Favoriler yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-8 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        
         {showSizeModal && selectedItem && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl border border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Boyut Seçin
                </h3>
                <button
                  onClick={closeSizeModal}
                  className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="mb-4">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <h4 className="font-semibold text-gray-800">{selectedItem.name}</h4>
                {selectedItem.shortDescription && (
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedItem.shortDescription}
                  </p>
                )}
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-sm text-gray-700 font-medium">Boyut seçin:</p>
                {selectedItem.sizes && Object.entries(selectedItem.sizes).map(([size, price]) => (
                  price > 0 && (
                    <label
                      key={size}
                      className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedSize === size
                          ? 'border-pink-500 bg-pink-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="size"
                          value={size}
                          checked={selectedSize === size}
                          onChange={(e) => setSelectedSize(e.target.value)}
                          className="text-pink-500 focus:ring-pink-500"
                        />
                        <span className="font-medium text-gray-800 uppercase">
                          {size}
                        </span>
                      </div>
                      <span className="font-bold text-pink-500">
                        {price.toFixed(2)} ₼
                      </span>
                    </label>
                  )
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={closeSizeModal}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  İptal et
                </button>
                <button
                  onClick={handleCartWithSize}
                  disabled={!selectedSize}
                  className="flex-1 px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                >
                  Sepete ekle
                </button>
              </div>
            </div>
          </div>
        )}

         <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-pink-500 transition-colors"
          >
            <FaArrowLeft />
            <span>Geri</span>
          </button>
          <div className="flex items-center gap-3">
            <FaHeart className="text-2xl text-pink-500" />
            <h1 className="text-3xl font-bold text-gray-800">
              Favoriler
            </h1>
            {wishlistItems.length > 0 && (
              <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm">
                {wishlistItems.length} ürün
              </span>
            )}
          </div>
        </div>

        {wishlistItems.length === 0 ? (
           <div className="text-center py-16">
            <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">
              Favorileriniz boş
            </h2>
            <p className="text-gray-500 mb-6">
              Beğendiğiniz ürünleri favorilere ekleyin
            </p>
            <button
              onClick={() => navigate('/menu')}
              className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors"
            >
              Menüye Git
            </button>
          </div>
        ) : (
          <div>
             <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Favorilerinizde {wishlistItems.length} ürün var
              </h2>
              <button
                onClick={clearWishlist}
                className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
              >
                <FaTrash />
                Favorileri temizle
              </button>
            </div>

             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {wishlistItems.map((item, index) => {
                const priceData = formatPrice(item);
                
                return (
                  <div
                    key={`${item.id}-${item.name}-${index}`}
                    className="bg-white border border-gray-200 p-4 shadow hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 rounded-lg flex flex-col"
                  >
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-32 object-cover mb-3 rounded-lg"
                      />
                      
                       <button
                        onClick={() => removeFromWishlist(item.id, item.name)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                      >
                        <FaTrash className="text-xs" />
                      </button>

                       {item.popularity > 85 && (
                        <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded-full">
                          Popüler
                        </div>
                      )}
                      {item.seasonal && (
                        <div className="absolute top-8 left-2 bg-orange-500 text-white px-2 py-1 text-xs rounded-full">
                          Mevsimlik
                        </div>
                      )}
                      {item.vegan && (
                        <div className="absolute bottom-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                          Vegan
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div className="space-y-2 mb-3">
                         <h3 className="text-base font-bold text-gray-900 line-clamp-1">
                          {item.name}
                        </h3>

                        {item.shortDescription && (
                          <p className="text-xs text-gray-600 line-clamp-2">
                            {item.shortDescription}
                          </p>
                        )}

                         {(() => {
                          const hasValidPrice = priceData !== null;
                          const hasTime = item.prepTime;

                          if (!hasValidPrice && !hasTime) return null;

                          return (
                            <div className="flex justify-between items-center">
                              {hasValidPrice && (
                                <div className="text-sm">
                                  <span className="text-black font-bold text-base">
                                    {priceData.value} ₼
                                  </span>
                                  {priceData.from && (
                                    <span className="text-gray-600 ml-1 text-xs">
                                      'den başlayarak
                                    </span>
                                  )}
                                </div>
                              )}
                              {hasTime && (
                                <div className="text-xs text-gray-500 flex items-center gap-1">
                                  <span>⏱</span>
                                  <span>{item.prepTime} dk</span>
                                </div>
                              )}
                            </div>
                          );
                        })()}

                         {item.caffeine !== undefined &&
                          item.caffeine !== null &&
                          item.caffeine !== 0 && (
                            <div className="text-xs text-gray-600">
                              ☕ Kafein:{" "}
                              {typeof item.caffeine === "object"
                                ? `${item.caffeine.s}-${item.caffeine.l}mg`
                                : `${item.caffeine}mg`}
                            </div>
                          )}
                      </div>

                       <div className="space-y-2">
                         <button
                          onClick={() => openSizeModal(item)}
                          className="w-full bg-green-600 text-white py-2 px-2 rounded-lg text-sm font-medium hover:bg-green-700 transition flex items-center justify-center gap-2"
                        >
                          <FaShoppingCart className="text-sm" />
                          Sepete Ekle
                        </button>

                         <button
                          onClick={() =>
                            navigate("/details", { state: { item } })
                          }
                          className="w-full bg-amber-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition"
                        >
                          Detayını Gör
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

             <div className="mt-12 text-center">
              <button
                onClick={() => navigate('/menu')}
                className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors mr-4"
              >
                Daha Çok Ürün Gör
              </button>
              
              <button
                onClick={() => navigate('/cart')}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Sepete Git
              </button>
            </div>
          </div>
        )}
      </div>
            <Float_cart/>

    </div>
  );
};

export default Wishlist;