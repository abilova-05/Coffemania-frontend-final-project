import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Details = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { category, item } = location.state || {};
  
  const [selectedSize, setSelectedSize] = useState(item?.sizes ? Object.keys(item.sizes)[0] : 's');
  const [quantity, setQuantity] = useState(1);

   const isLoggedIn = () => {
    return localStorage.getItem("isLoggedIn") === "true";
  };

   const handleWishlist = (item) => {
    if (!isLoggedIn()) {
      navigate("/login", { 
        state: { 
          from: "wishlist",
          item: item,
          message: "Wishlist-ə məhsul əlavə etmək üçün daxil olun",
          returnPath: "/details",
          itemData: { category, item }
        } 
      });
      return;
    }

     const existingWishlist = JSON.parse(localStorage.getItem('wishlistItems') || '[]');
    
     const existingItem = existingWishlist.find(
      wishlistItem => wishlistItem.id === item.id && wishlistItem.name === item.name
    );

    if (existingItem) {
      alert(`"${item.name}" artıq wishlist-də var! 💖`);
      return;
    }

     const wishlistItem = {
      ...item,
      addedAt: new Date().toISOString()
    };
    
    existingWishlist.push(wishlistItem);
    localStorage.setItem('wishlistItems', JSON.stringify(existingWishlist));
    
    alert(`"${item.name}" wishlist-ə əlavə olundu! 💖`);
  };

  const handleCart = (item) => {
    if (!isLoggedIn()) {
      navigate("/login", { 
        state: { 
          from: "cart",
          item: item,
          message: "Səbətə məhsul əlavə etmək üçün daxil olun",
          returnPath: "/details",
          itemData: { category, item }
        } 
      });
      return;
    }

     const cartItem = {
      ...item,
      selectedSize: item.sizes ? selectedSize : undefined,
      quantity: quantity,
      totalPrice: getCurrentPrice() * quantity,
      addedAt: new Date().toISOString()
    };

     const existingCart = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
     const existingItemIndex = existingCart.findIndex(
      cartItem => cartItem.id === item.id && 
                 cartItem.name === item.name &&
                 cartItem.selectedSize === (item.sizes ? selectedSize : undefined)
    );

    if (existingItemIndex !== -1) {
       existingCart[existingItemIndex].quantity += quantity;
      existingCart[existingItemIndex].totalPrice = existingCart[existingItemIndex].quantity * getCurrentPrice();
      alert(`"${item.name}" səbətində miqdarı ${existingCart[existingItemIndex].quantity} ədədə çatdı! 🛒`);
    } else {
       existingCart.push(cartItem);
      alert(`"${item.name}" səbətə əlavə olundu! 🛒`);
    }

    localStorage.setItem('cartItems', JSON.stringify(existingCart));
  };

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Məhsul tapılmadı</h2>
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
          >
            Menyaya qayıt
          </button>
        </div>
      </div>
    );
  }

  const getCurrentPrice = () => {
    if (item.sizes) {
      return item.sizes[selectedSize] || 0;
    } else if (item.price) {
      return item.price;
    }
    return 0;
  };

  const getTotalPrice = () => {
    return (getCurrentPrice() * quantity).toFixed(1);
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 99) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-16">
         <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Geri
          </button>
        </div>

         <div className="max-w-6xl mx-auto px-4 pb-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            
             <div className="grid lg:grid-cols-2 gap-8 p-8">
              
               <div className="space-y-6">
                <div className="flex justify-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full max-w-md h-80 object-cover rounded-xl"
                  />
                </div>

                 <div className="bg-white rounded-xl shadow-sm border p-6 space-y-6">
                   {item.sizes && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 mb-2">Ölçü</h3>
                      <div className="flex gap-2">
                        {Object.entries(item.sizes).map(([size, price]) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                              selectedSize === size
                                ? 'bg-amber-500 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            <div className="text-center">
                              <div className="uppercase font-bold">{size}</div>
                              <div className="text-xs">{price}₼</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                   <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-2">Miqdar</h3>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={quantity <= 1}
                        className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(1)}
                        disabled={quantity >= 99}
                        className="w-10 h-10 flex items-center justify-center bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                   <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="text-2xl font-bold text-gray-900">
                          {getTotalPrice()} ₼
                        </div>
                        {quantity > 1 && (
                          <div className="text-sm text-gray-500">
                            {getCurrentPrice()}₼ x {quantity}
                          </div>
                        )}
                      </div>
                    </div>

                     <div className="flex gap-3">
                      <button 
                        onClick={() => handleCart(item)}
                        className="flex-1 bg-amber-500 text-white py-3 px-6 rounded-lg hover:bg-amber-600 transition-all duration-200 font-semibold shadow-md hover:shadow-lg"
                      >
                        Səbətə əlavə et
                      </button>
                      <button 
                        onClick={() => handleWishlist(item)}
                        className="p-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                        title="Wishlist-ə əlavə et"
                      >
                        <svg className="w-6 h-6" fill="currentColor" stroke="none" viewBox="0 0 24 24">
                          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

               <div className="flex flex-col h-full">
                 <div className="mb-6">
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-amber-100 text-amber-800 text-sm rounded-full font-medium">
                      {category?.title}
                    </span>
                  </div>
                  
                  <h1 className="text-3xl font-bold text-gray-900 mb-3 capitalize leading-tight">
                    {item.name}
                  </h1>
                  
                   <div className="flex flex-wrap gap-4 mb-4">
                    {item.rating && (
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-semibold text-gray-900">{item.rating}</span>
                         {item.reviews && item.reviews > 0 && (
                          <span className="text-sm text-gray-500 ml-1">({item.reviews})</span>
                        )}
                      </div>
                    )}
                    
                    {item.prepTime && (
                      <div className="flex items-center text-gray-500">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm">{item.prepTime} dəqiqə</span>
                      </div>
                    )}
                    
                    {item.caffeine && item.caffeine !== 0 && (
                      <div className="flex items-center text-gray-500">
                        <span className="text-sm">
                          ☕ Kafein: {typeof item.caffeine === "object"
                            ? `${item.caffeine.s}-${item.caffeine.l}mg`
                            : `${item.caffeine}mg`}
                        </span>
                      </div>
                    )}
                  </div>

                   <div className="flex flex-wrap gap-2 mb-4">
                    {item.vegan && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">
                        🌱 Vegan
                      </span>
                    )}
                    {item.glutenFree && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full font-medium">
                        🌾 Gluten Free
                      </span>
                    )}
                    {item.dairyFree && (
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium">
                        🥛 Dairy Free
                      </span>
                    )}
                    {item.popularity > 85 && (
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full font-medium">
                        🔥 Popüler
                      </span>
                    )}
                    {item.seasonal && (
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full font-medium">
                        🍂 Mevsimlik
                      </span>
                    )}
                  </div>
                  
                   {item.shortDescription && (
                    <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                      {item.shortDescription}
                    </p>
                  )}

                   {item.longDescription && (
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {item.longDescription}
                    </p>
                  )}
                </div>

                 <div className="flex-1 space-y-6">
                  {item.ingredients && (
                    <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Tərkib
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {item.ingredients.map((ingredient, idx) => (
                          <div key={idx} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span className="text-sm text-gray-700">{ingredient}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.nutritionalInfo && (
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                      <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Qida Dəyəri (100g)
                      </h3>
                      <div className="grid grid-cols-4 gap-3">
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-blue-600">{item.nutritionalInfo.protein}</div>
                          <div className="text-xs text-gray-500">Protein</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-blue-600">{item.nutritionalInfo.carbs}</div>
                          <div className="text-xs text-gray-500">Karbohidrat</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-blue-600">{item.nutritionalInfo.fat}</div>
                          <div className="text-xs text-gray-500">Yağ</div>
                        </div>
                        <div className="bg-white rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-blue-600">{item.nutritionalInfo.fiber}</div>
                          <div className="text-xs text-gray-500">Lif</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {item.allergens && (
                    <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                      <h3 className="font-semibold text-red-800 mb-3 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        Alerjen Xəbərdarlığı
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {item.allergens.map((allergen, idx) => (
                          <div key={idx} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span className="text-sm text-red-600 font-medium">{allergen}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!item.ingredients && !item.nutritionalInfo && !item.allergens && (
                    <div className="bg-gray-50 rounded-xl p-6 text-center">
                      <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">Əlavə Məlumat</h3>
                      <p className="text-gray-600">
                        Bu məhsul haqqında ətraflı tərkib məlumatları tezliklə əlavə ediləcək.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;