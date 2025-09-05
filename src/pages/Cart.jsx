import React, { useState, useEffect } from 'react';
import { FaTrash, FaMinus, FaPlus, FaShoppingCart, FaArrowLeft, FaHeart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Float_wishlist from '../components/Float_wishlist.jsx';


const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const dispatchCartUpdate = () => {
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        const updatedCart = parsedCart.map(item => {
          const currentPrice = getCurrentPrice(item);
          return {
            ...item,
            currentPrice: currentPrice,
            totalPrice: currentPrice * item.quantity
          };
        });
        setCartItems(updatedCart);
      } catch (error) {
        console.error('Sepet yükleme hatası:', error);
        setCartItems([]);
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, isLoading]);

  const isLoggedIn = () => {
    return localStorage.getItem("isLoggedIn") === "true";
  };

  const getCurrentPrice = (item) => {
    if (item.sizes && item.selectedSize) {
      return item.sizes[item.selectedSize] || 0;
    } else if (item.price) {
      return item.price;
    }

    if (item.currentPrice !== undefined && item.currentPrice !== null && !isNaN(item.currentPrice)) {
      return Number(item.currentPrice);
    }

    console.warn('Fiyat bulunamadı:', item);
    return 0;
  };

  const getItemKey = (item) => {
    return `${item.id}-${item.name}-${item.selectedSize || 'nosize'}`;
  };

  const increaseQuantity = (targetItem) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (getItemKey(item) === getItemKey(targetItem)) {
          const newQuantity = item.quantity + 1;
          const currentPrice = getCurrentPrice(item);
          return {
            ...item,
            quantity: newQuantity,
            currentPrice: currentPrice,
            totalPrice: currentPrice * newQuantity
          };
        }
        return item;
      });

      return updatedItems;
    });
  };

  const decreaseQuantity = (targetItem) => {
    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (getItemKey(item) === getItemKey(targetItem)) {
          const newQuantity = Math.max(1, item.quantity - 1);
          const currentPrice = getCurrentPrice(item);
          return {
            ...item,
            quantity: newQuantity,
            currentPrice: currentPrice,
            totalPrice: currentPrice * newQuantity
          };
        }
        return item;
      });

      return updatedItems;
    });
  };

  const removeFromCart = (targetItem, itemName) => {
    if (window.confirm(`"${itemName}" ürününü sepetten silmek istediğinize eminsiniz?`)) {
      setCartItems(prevItems => {
        const filteredItems = prevItems.filter(item =>
          getItemKey(item) !== getItemKey(targetItem)
        );

        setTimeout(() => dispatchCartUpdate(), 0);

        return filteredItems;
      });

      alert(`"${itemName}" sepetten silindi! 🗑️`);
    }
  };

  const clearCart = () => {
    if (window.confirm('Bütün sepeti temizlemek istediğinize eminsiniz?')) {
      setCartItems([]);
      localStorage.removeItem('cartItems');
      alert('Sepet temizlendi! 🧹');

      dispatchCartUpdate();
    }
  };

  const addToWishlist = (item) => {
    if (!isLoggedIn()) {
      navigate("/login", {
        state: {
          from: "wishlist",
          item: item,
          message: "Favorilere ürün eklemek için giriş yapın",
          returnPath: "/cart"
        }
      });
      return;
    }

    const existingWishlist = JSON.parse(localStorage.getItem('wishlistItems') || '[]');

    const existingItem = existingWishlist.find(
      wishlistItem => wishlistItem.id === item.id && wishlistItem.name === item.name
    );

    if (existingItem) {
      alert(`"${item.name}" zaten favorilerde var! 💖`);
      return;
    }

    const wishlistItem = {
      ...item,
      selectedSize: undefined,
      quantity: undefined,
      totalPrice: undefined,
      addedAt: new Date().toISOString()
    };

    existingWishlist.push(wishlistItem);
    localStorage.setItem('wishlistItems', JSON.stringify(existingWishlist));

    alert(`"${item.name}" favorilere eklendi! 💖`);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const currentPrice = getCurrentPrice(item);
      return total + (currentPrice * item.quantity);
    }, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleQuantityInput = (targetItem, newQuantity) => {
    const quantity = parseInt(newQuantity);
    if (isNaN(quantity) || quantity < 1) return;
    if (quantity > 99) return;

    setCartItems(prevItems => {
      const updatedItems = prevItems.map(item => {
        if (getItemKey(item) === getItemKey(targetItem)) {
          const currentPrice = getCurrentPrice(item);
          return {
            ...item,
            quantity: quantity,
            currentPrice: currentPrice,
            totalPrice: currentPrice * quantity
          };
        }
        return item;
      });

      return updatedItems;
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4e6e62] mx-auto"></div>
          <p className="mt-4 text-gray-600">Sepet yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-8 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-[#4e6e62] transition-colors"
          >
            <FaArrowLeft />
            <span>Geri</span>
          </button>
          <div className="flex items-center gap-3">
            <FaShoppingCart className="text-2xl text-[#4e6e62]" />
            <h1 className="text-3xl font-bold text-gray-800">
              Alışveriş Sepeti
            </h1>
            {cartItems.length > 0 && (
              <span className="bg-[#4e6e62] text-white px-3 py-1 rounded-full text-sm">
                {getTotalItems()} ürün
              </span>
            )}
          </div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-600 mb-2">
              Sepetiniz boş
            </h2>
            <p className="text-gray-500 mb-6">
              Alışverişe başlamak için ürün ekleyin
            </p>
            <button
              onClick={() => navigate('/menu')}
              className="bg-[#4e6e62] text-white px-6 py-3 rounded-lg hover:bg-[#3e5a4e] transition-colors"
            >
              Menüye Git
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-6">

                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Sepetinizde {cartItems.length} çeşit ürün var
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
                  >
                    <FaTrash />
                    Sepeti temizle
                  </button>
                </div>

                <div className="space-y-4">
                  {cartItems.map((item, index) => {
                    const currentPrice = getCurrentPrice(item);
                    const itemTotal = currentPrice * item.quantity;
                    const uniqueKey = `${getItemKey(item)}-${index}`;

                    return (
                      <div key={uniqueKey}
                        className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">

                        <div className="relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => navigate("/details", { state: { item } })}
                          />

                          {item.vegan && (
                            <div className="absolute -bottom-1 -left-1 bg-green-500 text-white px-1 py-0.5 text-xs rounded-full">
                              Vegan
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-800 text-lg">
                              {item.name}
                            </h3>

                            <div className="flex gap-2">
                              <button
                                onClick={() => addToWishlist(item)}
                                className="text-pink-500 hover:text-pink-700 p-1 hover:bg-pink-50 rounded transition-colors"
                                title="Favorilere ekle"
                              >
                                <FaHeart className="text-sm" />
                              </button>
                              <button
                                onClick={() => removeFromCart(item, item.name)}
                                className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                                title="Sepetten sil"
                              >
                                <FaTrash className="text-sm" />
                              </button>
                            </div>
                          </div>

                          {item.selectedSize && (
                            <p className="text-sm text-gray-600 mb-1">
                              Boyut: <span className="font-medium uppercase bg-gray-100 px-2 py-0.5 rounded">{item.selectedSize}</span>
                            </p>
                          )}

                          {item.shortDescription && (
                            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                              {item.shortDescription}
                            </p>
                          )}

                          <div className="flex items-center justify-between">
                            <div className="space-y-1">
                              <div className="text-lg font-bold text-[#4e6e62]">
                                {currentPrice > 0 ? `${itemTotal.toFixed(2)} ₼` : 'Fiyat yok'}
                              </div>
                              {item.quantity > 1 && currentPrice > 0 && (
                                <div className="text-sm text-gray-500">
                                  {currentPrice.toFixed(2)}₼ x {item.quantity}
                                </div>
                              )}
                              {item.selectedSize && (
                                <div className="text-xs text-gray-400">
                                  Boyut: {item.selectedSize.toUpperCase()}
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => decreaseQuantity(item)}
                                disabled={item.quantity <= 1}
                                className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                <FaMinus className="text-xs" />
                              </button>

                              <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => handleQuantityInput(item, e.target.value)}
                                min="1"
                                max="99"
                                className="w-12 text-center font-semibold border border-gray-300 rounded px-1 py-1 text-sm focus:border-[#4e6e62] focus:outline-none"
                              />

                              <button
                                onClick={() => increaseQuantity(item)}
                                disabled={item.quantity >= 99}
                                className="w-8 h-8 bg-[#4e6e62] text-white rounded-full flex items-center justify-center hover:bg-[#3e5a4e] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              >
                                <FaPlus className="text-xs" />
                              </button>
                            </div>
                          </div>

                          {(item.prepTime || (item.caffeine && item.caffeine !== 0)) && (
                            <div className="flex gap-4 text-xs text-gray-500 mt-2">
                              {item.prepTime && (
                                <span>⏱ {item.prepTime} dakika</span>
                              )}
                              {item.caffeine && item.caffeine !== 0 && (
                                <span>
                                  ☕ Kafein: {typeof item.caffeine === "object"
                                    ? `${item.caffeine.s}-${item.caffeine.l}mg`
                                    : `${item.caffeine}mg`}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-32">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Sipariş Özeti
                </h2>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-gray-600">
                    <span>Ürünler ({getTotalItems()} adet)</span>
                    <span>{calculateTotal().toFixed(2)} ₼</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Kargo</span>
                    <span className="text-green-600">Ücretsiz</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Hizmet bedeli</span>
                    <span className="text-green-600">0.00 ₼</span>
                  </div>

                  <hr className="my-3" />

                  <div className="flex justify-between text-lg font-bold text-gray-800">
                    <span>Toplam</span>
                    <span className="text-[#4e6e62]">{calculateTotal().toFixed(2)} ₼</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!isLoggedIn()) {
                      navigate("/login", {
                        state: {
                          from: "checkout",
                          message: "Sipariş vermek için giriş yapın"
                        }
                      });
                    } else {
                      navigate('/checkout');
                    }
                  }}
                  disabled={calculateTotal() === 0}
                  className="w-full bg-[#4e6e62] text-white py-3 rounded-lg hover:bg-[#3e5a4e] transition-colors font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sipariş Ver
                </button>

                <button
                  onClick={() => navigate('/menu')}
                  className="w-full mt-3 border border-[#4e6e62] text-[#4e6e62] py-3 rounded-lg hover:bg-[#4e6e62] hover:text-white transition-colors"
                >
                  Alışverişe devam et
                </button>

                <div className="mt-6 text-sm text-gray-600 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span>Ücretsiz kargo</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    <span>30 dakika içinde teslimat</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    <span>7/24 müşteri desteği</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    <Float_wishlist/>

    </div>
  );
};

export default Cart;