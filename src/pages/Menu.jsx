import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaTimes } from "react-icons/fa";
import Float_cart from '../components/Float_cart';
import Float_wishlist from '../components/Float_wishlist.jsx';
const Menu = () => {
  const [menuData, setMenuData] = useState([]);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const navigate = useNavigate();
  const categoryRefs = useRef({});

  useEffect(() => {
    fetch("/data/menu.json")
      .then((res) => res.json())
      .then((data) => setMenuData(data))
      .catch((err) => console.error("Data fetch error:", err));
  }, []);

  const dispatchCartUpdate = () => {
    window.dispatchEvent(new CustomEvent('cartUpdated'));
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

  const scrollToCategory = (category) => {
    const element = categoryRefs.current[category];
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isLoggedIn = () => {
    return localStorage.getItem("isLoggedIn") === "true";
  };

  const handleWishlist = (item) => {
    if (!isLoggedIn()) {
      navigate("/login", { 
        state: { 
          from: "wishlist",
          item: item,
          message: "Wishlist-ə məhsul əlavə etmək üçün daxil olun"
        } 
      });
      return;
    }

    const existingWishlist = JSON.parse(localStorage.getItem('wishlistItems') || '[]');
    
    const existingItem = existingWishlist.find(
      wishlistItem => wishlistItem.id === item.id && wishlistItem.name === item.name
    );

    if (existingItem) {
      alert(`"${item.name}" artıq wishlist-də var!`);
      return;
    }

    const wishlistItem = {
      ...item,
      addedAt: new Date().toISOString()
    };
    
    existingWishlist.push(wishlistItem);
    localStorage.setItem('wishlistItems', JSON.stringify(existingWishlist));
    
    alert(`"${item.name}" wishlist-ə əlavə olundu!`);
  };

  const openSizeModal = (item) => {
    if (!isLoggedIn()) {
      navigate("/login", { 
        state: { 
          from: "cart",
          item: item,
          message: "Səbətə məhsul əlavə etmək üçün daxil olun"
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
        `"${item.name}" səbətində miqdarı artırıldı! (${existingCart[existingIndex].quantity})`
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

      alert(`"${item.name}" səbətə əlavə olundu!`);
      
      localStorage.setItem('cartItems', JSON.stringify(existingCart));
      
      dispatchCartUpdate();
    }
  };

  const handleCartWithSize = () => {
    if (!selectedSize) {
      alert("Zəhmət olmasa ölçü seçin!");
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
        `"${selectedItem.name}" (${selectedSize.toUpperCase()}) səbətində miqdarı artırıldı! (${existingCart[existingIndex].quantity})`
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
        `"${selectedItem.name}" (${selectedSize.toUpperCase()}) səbətə əlavə olundu!`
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

  return (
    <div
      className="menu-page pt-40 space-y-20"
      style={{ backgroundImage: "url('/assets/photos/bg.webp')" }}
    >
      {showSizeModal && selectedItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 h-full">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-2xl border border-gray-200">
            <div className="flex justify-between items-center mb-4  ">
              <h3 className="text-lg font-semibold text-gray-800">
                Ölçü Seçin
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
              <p className="text-sm text-gray-700 font-medium">Ölçü seçin:</p>
              {selectedItem.sizes && Object.entries(selectedItem.sizes).map(([size, price]) => (
                price > 0 && (
                  <label
                    key={size}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                      selectedSize === size
                        ? 'border-[#CDA376] bg-[#CDA376]/10'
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
                        className="text-[#CDA376] focus:ring-[#CDA376]"
                      />
                      <span className="font-medium text-gray-800 uppercase">
                        {size}
                      </span>
                    </div>
                    <span className="font-bold text-[#CDA376]">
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
                Ləğv et
              </button>
              <button
                onClick={handleCartWithSize}
                disabled={!selectedSize}
                className="flex-1 px-4 py-2 bg-[#CDA376] text-white rounded-lg hover:bg-[#E17100] disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
              >
                Səbətə əlavə et
              </button>
            </div>
          </div>
        </div>
      )}

       <div className="sticky top-24 z-40 bg-white/80 backdrop-blur-sm py-2 px-4 flex gap-2 justify-center shadow-md rounded-lg mx-4">
        {menuData.map((cat) => (
          <button
            key={cat.id}
            onClick={() => scrollToCategory(cat.category)}
            className="px-3 py-1.5 bg-[#CDA376] text-white rounded-md hover:bg-[#E17100] transition text-xs font-medium"
          >
            {cat.title}
          </button>
        ))}
      </div>

       {menuData.map((category) => (
        <div
          key={category.id}
          ref={(el) => (categoryRefs.current[category.category] = el)}
          className="category-section px-8 scroll-mt-40"
        >
          <div className="flex flex-col md:flex-row items-center gap-15 mb-10">
            <div className="flex-1 text-center md:text-left max-w-[500px] p-10">
              <h2 className="text-gray-700 text-6xl mb-4 font-bold">
                {category.title}
              </h2>
              <p className="text-gray-600 text-[11px] leading-6">
                {category.description}
              </p>
            </div>
            <div className="flex-1">
              {category.video && (
                <video
                  src={category.video}
                  autoPlay
                  muted
                  loop
                  className="w-full h-80 md:h-96 object-cover rounded-lg"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
          </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-5">
            {category.items.map((item, idx) => (
              <div
                key={idx}
                className="border border-[#3333332c] p-4 shadow hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 bg-white/80 backdrop-blur-sm rounded-lg min-h-[450px] flex flex-col"
              >
                <div className="relative flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-60 object-cover mb-3 rounded-lg"
                  />
                  {item.popularity > 85 && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 text-xs rounded-full">
                      Popüler
                    </div>
                  )}
                  {item.seasonal && (
                    <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 text-xs rounded-full">
                      Mevsimlik
                    </div>
                  )}
                  {item.vegan && (
                    <div className="absolute bottom-2 left-2 bg-green-500 text-white px-2 py-1 text-xs rounded-full">
                      Vegan
                    </div>
                  )}
                </div>

                <div className="space-y-2 flex-1 flex flex-col">
                   <h3 className="text-lg font-bold text-gray-900 line-clamp-2">
                    {item.name}
                  </h3>

                  {item.shortDescription && (
                    <p className="text-sm text-gray-600 line-clamp-3 flex-1">
                      {item.shortDescription}
                    </p>
                  )}

                  {(() => {
                    const priceData = formatPrice(item);
                    const hasValidPrice = priceData !== null;
                    const hasTime = item.prepTime;

                    if (!hasValidPrice && !hasTime) return null;

                    return (
                      <div className="flex justify-between items-center py-2">
                        {hasValidPrice && (
                          <div className="text-sm">
                            <span className="text-black font-bold text-base">
                              {priceData.value} ₼
                            </span>
                            {priceData.from && (
                              <span className="text-gray-600 ml-1 text-sm">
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

                   <div className="space-y-2 mt-auto pt-3">
                     <div className="flex gap-2">
                      <button
                        onClick={() => handleWishlist(item)}
                        className="flex-1 bg-pink-500 text-white py-2 px-2 rounded-lg text-xs font-medium hover:bg-pink-600 transition flex items-center justify-center gap-1"
                      >
                        <FaHeart className="text-xs" />
                        <span className="hidden sm:inline">Wishlist</span>
                      </button>
                      <button
                        onClick={() => openSizeModal(item)}
                        className="flex-1 bg-green-600 text-white py-2 px-2 rounded-lg text-xs font-medium hover:bg-green-700 transition flex items-center justify-center gap-1"
                      >
                        <FaShoppingCart className="text-xs" />
                        <span className="hidden sm:inline">Səbət</span>
                      </button>
                    </div>

                     <button
                      onClick={() =>
                        navigate("/details", { state: { category, item } })
                      }
                      className="w-full bg-amber-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-amber-700 transition"
                    >
                      Detayını Gör
                    </button>
                  </div>
                </div>
              </div> 
            ))}
          </div>
        </div> 
      ))}
      <Float_wishlist/>
      <Float_cart/>
    </div>

  );
};

export default Menu;