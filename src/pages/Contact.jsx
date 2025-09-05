import React, { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebook,
  FaTwitter,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      alert("Mesaj göndermek için önce giriş yapın!");
      navigate("/login"); 
      return;
    }

    alert("Mesajınız gönderildi! En kısa sürede sizinle iletişime geçeceğiz.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Bize Yazın</h2>
          <p className="text-gray-600 mb-6">
            Sorunuz veya öneriniz varsa, bizimle paylaşın.
          </p>
          <form className="space-y-6">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Ad Soyad *"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="E-posta *"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Telefon"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="5"
              placeholder="Mesajınız *"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 resize-none"
            ></textarea>
            <button
              onClick={handleSubmit}
              className="w-full bg-amber-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-300"
            >
              Mesajı Gönder
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          İletişim Bilgilerimiz
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <FaPhone className="text-green-600 text-3xl mx-auto mb-4" />
            <h3 className="font-semibold text-gray-800">Telefon</h3>
            <a
              href="tel:+905551234567"
              className="text-lg font-bold text-green-600 hover:underline"
            >
              +90 555 123 45 67
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <FaEnvelope className="text-blue-600 text-3xl mx-auto mb-4" />
            <h3 className="font-semibold text-gray-800">E-posta</h3>
            <a
              href="mailto:info@coffeemania.com"
              className="text-lg font-bold text-blue-600 hover:underline"
            >
              info@coffeemania.com
            </a>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <h3 className="font-semibold text-gray-800 mb-4">Sosyal Medya</h3>
            <div className="flex justify-center gap-4">
              <a
                href="https://instagram.com/coffeemania"
                target="_blank"
                rel="noreferrer"
                className="bg-pink-500 text-white p-3 rounded-full hover:bg-pink-600"
              >
                <FaInstagram />
              </a>
              <a
                href="https://facebook.com/coffeemania"
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-700"
              >
                <FaFacebook />
              </a>
              <a
                href="https://twitter.com/coffeemania"
                target="_blank"
                rel="noreferrer"
                className="bg-sky-500 text-white p-3 rounded-full hover:bg-sky-600"
              >
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3111.193!2d27.138!3d38.4192!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14bbdf123456789%3A0xabcdef123456789!2sAlsancak%20Izmir!5e0!3m2!1str!2str!4v1693400000000!5m2!1str!2str"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            className="rounded-xl"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;