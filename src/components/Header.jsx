import React, { useEffect, useState } from 'react';
import { RiMenu2Line } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { FaHeart, FaShoppingCart, FaUser, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [userHoverTimeout, setUserHoverTimeout] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = localStorage.getItem("isLoggedIn") === "true";
      const authToken = localStorage.getItem("authToken");
      
      // SessionStorage-dan hazırki user məlumatlarını al
      const currentUser = sessionStorage.getItem("currentUser");
      
      setIsLoggedIn(loginStatus && authToken);
      if (loginStatus && authToken && currentUser) {
        setUserData(JSON.parse(currentUser));
      } else {
        setUserData(null);
      }
      
      updateCounts();
    };

    checkLoginStatus();

    window.addEventListener('storage', checkLoginStatus);
    
    const interval = setInterval(checkLoginStatus, 1000);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const updateCounts = () => {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const wishlistItems = JSON.parse(localStorage.getItem('wishlistItems') || '[]');
    
    const totalCartItems = cartItems.reduce((total, item) => total + (item.quantity || 1), 0);
    setCartCount(totalCartItems);
    setWishlistCount(wishlistItems.length);
  };

  const handleUserMouseEnter = () => {
    if (userHoverTimeout) {
      clearTimeout(userHoverTimeout);
    }
    setIsUserMenuOpen(true);
  };

  const handleUserMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsUserMenuOpen(false);
    }, 200);
    setUserHoverTimeout(timeout);
  };

  const handleLogout = () => {
    // Session məlumatlarını sil (e-mail və hazırki sessiya məlumatları)
    sessionStorage.removeItem("currentUser");
    
    // Auth məlumatlarını sil
    localStorage.removeItem("authToken");
    localStorage.removeItem("isLoggedIn");
    
    // Cart və wishlist məlumatlarını da silin
    localStorage.removeItem("cartItems");
    localStorage.removeItem("wishlistItems");
    
    // User qeydiyyat məlumatları localStorage-da qalır (yenidən giriş üçün)
    // localStorage.removeItem("user"); // Bu sətri açmayın!
    
    setIsLoggedIn(false);
    setUserData(null);
    setCartCount(0);
    setWishlistCount(0);
    setIsUserMenuOpen(false);
    navigate("/");
    alert("Çıxış edildi! 👋");
  };

  return (
    <div
      className={`fixed headerr w-full z-90 transition-colors duration-300 
      ${isScrolled
        ? 'bg-white text-black'
        : 'bg-gradient-to-b from-black/80 to-transparent text-white'}`}>

      <div className='flex w-[100vw] justify-between items-center py-5 md:px-10 px-3'>

        <div className='md:w-1/3 w-1/2'>
          <Link to="/">
            {isScrolled ? (
              <img src="/assets/photos/logo/coffeemania.png" className='w-[250px]' alt="scrolled logo" />
            ) : (
              <img src="/assets/photos/logo/coffeemania-next-logo.png" className='w-[220px]' alt="white logo" />
            )}
          </Link>
        </div>

        <ul className='gap-3 w-1/3 justify-center hidden lg:flex md:gap-7 cursor-pointer group items-center lg:text-[14px]'>
          <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
            <Link to="/">Anasayfa</Link>
          </li>
          
          <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
            <Link to="/about">Hakkımızda</Link>
          </li>

          <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
            <Link to="/meetingpoints">Buluşma Noktalarımız</Link>
          </li>
          <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
            <Link to="/menu">Menü</Link>
          </li>
          <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
            <Link to="/contact">İletişim</Link>
          </li>

          {isLoggedIn && (
            <>
              <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
                <Link to="/wishlist" className='relative flex items-center gap-1'>
                  <FaHeart />
                  <span className='hidden md:inline'>Favori</span>
                  {wishlistCount > 0 && (
                    <span className='absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              </li>
              <li className='whitespace-nowrap group-hover:opacity-30 hover:!opacity-100 transition-opacity duration-300'>
                <Link to="/cart" className='relative flex items-center gap-1'>
                  <FaShoppingCart />
                  <span className='hidden md:inline'>Sepet</span>
                  {cartCount > 0 && (
                    <span className='absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>
            </>
          )}
        </ul>

        <div className='md:gap-6 gap-4 md:w-1/3 w-1/2 justify-end items-center flex'>
          
          {isLoggedIn ? (
            <div 
              className='relative'
              onMouseEnter={handleUserMouseEnter}
              onMouseLeave={handleUserMouseLeave}
            >
              <div className={`flex items-center gap-2 cursor-pointer p-2 rounded-lg transition-all duration-300
                ${isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/20'}`}>
                <FaUser className={`text-lg ${isScrolled ? 'text-black' : 'text-white'}`} />
                <span className={`text-sm hidden sm:inline ${isScrolled ? 'text-black' : 'text-white'}`}>
                  {userData?.email?.split('@')[0] || 'User'}
                </span>
              </div>

              {isUserMenuOpen && (
                <div 
                  className='absolute top-full right-0 mt-2 bg-white shadow-lg rounded-lg py-3 px-4 min-w-[180px] border'
                  onMouseEnter={handleUserMouseEnter}
                  onMouseLeave={handleUserMouseLeave}
                >
                  <div className='text-gray-600 text-sm mb-2 pb-2 border-b'>
                    {userData?.email}
                  </div>
                  
                  <Link 
                    to="/wishlist" 
                    className='flex items-center gap-2 text-gray-700 hover:text-[#4e6e62] py-2 text-sm transition-colors duration-200'
                  >
                    <FaHeart className='text-pink-500' />
                    <span>Wishlist ({wishlistCount})</span>
                  </Link>
                  
                  <Link 
                    to="/cart" 
                    className='flex items-center gap-2 text-gray-700 hover:text-[#4e6e62] py-2 text-sm transition-colors duration-200'
                  >
                    <FaShoppingCart className='text-green-500' />
                    <span>Səbət ({cartCount})</span>
                  </Link>

                  <hr className='my-2' />
                  
                  <button
                    onClick={handleLogout}
                    className='flex items-center gap-2 text-red-600 hover:text-red-800 py-2 text-sm transition-colors duration-200 w-full'
                  >
                    <FaSignOutAlt />
                    <span>Çıxış</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link 
              to="/login"
              className={`border text-[13px] sm:text-[15px] rounded-3xl px-4 py-2 cursor-pointer
               transition-all duration-300 hover:scale-y-90
              ${isScrolled
                ? 'border-black text-black hover:bg-[#4e6e62] hover:text-white'
                : 'border-[#9FB7AE] text-white hover:bg-[#9FB7AE]'}`}
            >
              Giriş
            </Link>
          )}

          <RiMenu2Line
            onClick={() => setIsOpen(true)}
            className={`md:text-3xl text-2xl cursor-pointer lg:hidden
            ${isScrolled ? 'text-black' : 'text-white'}`}
          />
        </div>
      </div>

      <div className={`fixed top-0 left-0 w-full bg-white shadow-lg z-50 transition-transform duration-300 overflow-hidden
        ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                
        <div className="flex justify-between items-center p-5 border-b">
          <img src="/assets/photos/logo/coffeemania.png" className="w-[150px]" alt="logo" />
          <IoClose 
            className="text-3xl text-black cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>

        <ul className="flex flex-col gap-5 p-5 text-lg text-gray-800">
          
          {isLoggedIn && (
            <li className="bg-gray-50 p-3 rounded-lg mb-2">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm">Xoş gəlmisiniz!</div>
                  <div className="text-xs text-gray-600">{userData?.email}</div>
                </div>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Çıxış
                </button>
              </div>
            </li>
          )}

          <li>
            <Link to="/" onClick={() => setIsOpen(false)}>Anasayfa</Link>
          </li>
          
          <li>
            <Link to="/about" onClick={() => setIsOpen(false)}>Hakkımızda</Link>
          </li>

          <li>
            <Link to="/meetingpoints" onClick={() => setIsOpen(false)}>Buluşma Noktalarımız</Link>
          </li>
          <li>
            <Link to="/menu" onClick={() => setIsOpen(false)}>Menü</Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setIsOpen(false)}>İletişim</Link>
          </li>
         {isLoggedIn ? (
            <>
              <li>
                <Link 
                  to="/wishlist" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2"
                >
                  <FaHeart className="text-pink-500" />
                  <span>Wishlist ({wishlistCount})</span>
                </Link>
              </li>
              <li>
                <Link 
                  to="/cart" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2"
                >
                  <FaShoppingCart className="text-green-500" />
                  <span>Səbət ({cartCount})</span>
                </Link>
              </li>
            </>
          ) : (
            <li>
              <Link 
                to="/login" 
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 bg-[#4e6e62] text-white p-3 rounded-lg"
              >
                <FaUser />
                <span>Giriş Et</span>
              </Link>
            </li>
          )}
        </ul>

        <div className="pb-10"></div>
      </div>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}
    </div>
  );
};

export default Header;