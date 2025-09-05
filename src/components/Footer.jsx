import React from 'react'
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      alert('Lütfen email adresinizi girin');
      return;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Lütfen geçerli bir email adresi girin');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      alert('Email adresiniz başarıyla kaydedildi!');
      setEmail('');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="bg-[#0D0F14] text-white py-22 px-6 h-[91vh]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 relative">
        
        <div className="block md:hidden col-span-2">
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-4 mb-6">
              <img src="/assets/photos/footer/logoo.png" alt="logo" className="h-8" />
              <span className="text-lg font-semibold">NEXT</span>
            </div>
            
            <div className="flex gap-4 mb-8">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                 className="bg-[#ffffff16] p-3 rounded-lg w-10 h-10 flex items-center justify-center hover:bg-[#ffffff30] transition-colors">
                <FaInstagram className="text-sm" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                 className="bg-[#ffffff16] p-3 rounded-lg w-10 h-10 flex items-center justify-center hover:bg-[#ffffff30] transition-colors">
                <FaFacebook className="text-sm" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="bg-[#ffffff16] p-3 rounded-lg w-10 h-10 flex items-center justify-center hover:bg-[#ffffff30] transition-colors">
                <FaLinkedin className="text-sm" />
              </a>
            </div>
          </div>

          <div className="text-center mb-8">
            <h3 className="text-lg font-bold mb-3">Bizi Ziyaret Edin</h3>
            <p className="text-sm text-gray-300 mb-1">Umurbey Mahallesi 1501 Sk. No: 2/A</p>
            <p className="text-sm text-gray-300 mb-6">Alsancak – İzmir</p>
            
            <h3 className="text-lg font-bold mb-3">İletişime Geç!</h3>
            <a href="tel:+902324221932" className="block text-sm text-gray-300 mb-1 hover:text-white transition-colors">
              +90 232 422 19 32
            </a>
            <a href="mailto:info@coffeemania.com" className="block text-sm text-gray-300 mb-6 hover:text-white transition-colors">
              info@coffeemania.com
            </a>
          </div>

          <div className="mb-8">
            <form onSubmit={handleEmailSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail Adresiniz...*"
                className="bg-[#1d1f24] px-4 py-3 rounded-lg text-sm outline-none placeholder-gray-400 w-full focus:ring-2 focus:ring-white/20"
                disabled={isSubmitting}
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className="bg-black hover:bg-gray-800 disabled:bg-gray-600 text-white px-6 py-3 text-sm font-medium rounded-lg transition-colors"
              >
                {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
              </button>
            </form>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-xs text-[#ffffffb4] mb-4">
              <span>© Copyright Coffeemania Next All Rights Reserved</span>
            </div>
            <img src="assets/photos/footer/brand.webp" alt="brand" className="h-4 mx-auto" />
          </div>
        </div>

        <div className="hidden md:block">
          <div className="md:flex justify-between gap-10">
            <div>
              <p className="text-xl font-bold my-2">Bizi Ziyaret Edin</p>
              <p>Umurbey Mahallesi 1501 Sk. No: 2/A</p>
              <p>Alsancak – İzmir</p>
            </div>
            <div>
              <p className="text-xl font-bold my-2">İletişime Geç!</p>
              <a href="tel:+902324221932" className="block hover:text-gray-300 transition-colors">
                +90 232 422 19 32
              </a>
              <a href="mailto:info@coffeemania.com" className="block hover:text-gray-300 transition-colors">
                info@coffeemania.com
              </a>
            </div>
          </div>

          <div className="my-10">
            <form onSubmit={handleEmailSubmit} className="flex items-center bg-[#1d1f24] rounded-full overflow-hidden focus-within:ring-2 focus-within:ring-white/20">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail Adresiniz...*"
                className="flex-1 bg-transparent px-5 py-3 text-sm outline-none placeholder-gray-400"
                disabled={isSubmitting}
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className="bg-black hover:bg-gray-800 disabled:bg-gray-600 text-white px-6 py-3 text-sm font-medium rounded-full transition-colors"
              >
                {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
              </button>
            </form>
          </div>

          <div className="flex items-center gap-2 text-[#ffffffb4] mt-8">
            <p>© Copyright Coffeemania Next All Rights Reserved |</p>
            <img src="assets/photos/footer/brand.webp" alt="brand" className="h-5" />
          </div>
        </div>

        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-white/20"></div>

        <div className="hidden md:flex flex-col items-center justify-center">
          <img src="/assets/photos/footer/logoo.png" alt="logo" className="h-16" />
          <div className="flex gap-2 mt-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
               className="bg-[#ffffff16] p-2 rounded-2xl w-8 h-8 flex items-center justify-center hover:bg-[#ffffff30] transition-colors">
              <FaInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
               className="bg-[#ffffff16] p-2 rounded-2xl w-8 h-8 flex items-center justify-center hover:bg-[#ffffff30] transition-colors">
              <FaFacebook />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="bg-[#ffffff16] p-2 rounded-2xl w-8 h-8 flex items-center justify-center hover:bg-[#ffffff30] transition-colors">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      <section className="text-white mt-20 hidden md:block">
        <div className="px-6">
          <div className="flex items-center gap-8">
            <div className="flex-shrink-0 flex flex-col items-start gap-2">
              <span className="w-13 m-auto h-[2px] bg-white opacity-70 block mb-2"></span>
              <div className="uppercase text-[20px] m-auto font-medium">we are the</div>
              <div className="flex items-center gap-4 mt-1">
                <span className="w-2 h-2 rounded-full bg-white/90"></span>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-none tracking-tight">NEXT</h1>
                <span className="w-2 h-2 rounded-full bg-white/90"></span>
              </div>
              <div className="uppercase tracking-wide text-sm m-auto font-medium mt-2">generation</div>
              <span className="w-13 m-auto h-[2px] bg-white opacity-70 block mt-3"></span>
            </div>
            <div className="flex-1">
              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px h-full bg-white/10"></div>
                <div className="h-[2px] bg-white/90 mt-8 w-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Footer;