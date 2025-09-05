 import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const End = () => {
  const navigate = useNavigate();
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
      localStorage.removeItem('cartItems');
    
     window.dispatchEvent(new CustomEvent('cartUpdated'));
    
     setTimeout(() => setShowAnimation(true), 300);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-20 flex justify-center items-center px-4">
      <div className="w-full max-w-xl bg-white rounded-lg shadow-md p-8 text-center">
        
         <div className="mb-8">
          <div className={`mx-auto w-24 h-24 rounded-full bg-green-100 flex items-center justify-center transition-all duration-700 ${showAnimation ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
            <svg 
              className={`w-12 h-12 text-green-500 transition-all duration-1000 delay-300 ${showAnimation ? 'scale-100' : 'scale-0'}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={3} 
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

         <div className={`transition-all duration-700 delay-500 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <h1 className="text-3xl font-bold text-[#CDA376] mb-6">
            Siparişiniz Tamamlandı!
          </h1>
        </div>

         <div className={`transition-all duration-700 delay-700 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <button
            onClick={() => navigate('/menu')}
            className="px-8 py-3 bg-[#CDA376] text-white rounded-lg font-semibold hover:bg-[#b48a63] transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            Menüye Dön
          </button>
        </div>

      </div>
    </div>
  );
};

export default End;