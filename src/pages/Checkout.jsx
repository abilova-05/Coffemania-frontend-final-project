import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [formData, setFormData] = useState({
    firstName: 'Ahmet',
    lastName: 'Yılmaz',
    email: 'ahmet.yilmaz@example.com',
    phone: '0555 123 45 67',
    address: 'Bahçelievler Mah. Atatürk Cad. No:123',
    city: 'İzmir',
    postalCode: '35000',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();
  navigate('/end'); 
};

  return (
    <div className="min-h-screen pb-15 bg-gray-50 pt-20 flex justify-center items-center px-4 text-[#33333370]">
      <div className="w-full max-w-3xl bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-[#CDA376] mb-6 text-center">Ödeme İşlemi</h1>

        <div className="flex justify-center mb-10">
          <div className="flex items-center">
            <div className="flex flex-col items-center mr-8">
              <div className="w-10 h-10 rounded-full bg-[#CDA376] text-white flex items-center justify-center">1</div>
              <span className="mt-2 text-sm text-[#CDA376] font-medium">Sepet</span>
            </div>
            <div className="h-1 w-16 bg-[#CDA376]"></div>
            <div className="flex flex-col items-center mx-8">
              <div className="w-10 h-10 rounded-full bg-[#CDA376] text-white flex items-center justify-center">2</div>
              <span className="mt-2 text-sm text-[#CDA376] font-medium">Ödeme</span>
            </div>
            <div className="h-1 w-16 bg-gray-300"></div>
            <div className="flex flex-col items-center ml-8">
              <div className="w-10 h-10 rounded-full bg-gray-300 text-gray-600 flex items-center justify-center">3</div>
              <span className="mt-2 text-sm text-gray-600">Onay</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="bg-white rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-[#CDA376] mb-4">Fatura Bilgileri</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2">Ad</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Soyad</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">E-posta</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Telefon</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Adres</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-gray-700 mb-2">Şehir</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Posta Kodu</label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                  required
                />
              </div>
            </div>

            <h2 className="text-xl font-semibold text-[#CDA376] mb-4">Ödeme Yöntemi</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer ${paymentMethod === 'creditCard' ? 'border-[#CDA376] bg-[#F8F3ED]' : 'border-gray-300'}`}
                onClick={() => setPaymentMethod('creditCard')}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 ${paymentMethod === 'creditCard' ? 'border-[#CDA376] bg-[#CDA376]' : 'border-gray-400'}`}></div>
                  <span className="font-medium">Kredi Kartı</span>
                </div>
              </div>
              <div
                className={`border-2 rounded-lg p-4 cursor-pointer ${paymentMethod === 'cash' ? 'border-[#CDA376] bg-[#F8F3ED]' : 'border-gray-300'}`}
                onClick={() => setPaymentMethod('cash')}
              >
                <div className="flex items-center">
                  <div className={`w-5 h-5 rounded-full border-2 mr-3 ${paymentMethod === 'cash' ? 'border-[#CDA376] bg-[#CDA376]' : 'border-gray-400'}`}></div>
                  <span className="font-medium">Kapıda Ödeme</span>
                </div>
              </div>
            </div>

            {paymentMethod === 'creditCard' && (
              <>
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2">Kart Numarası</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Son Kullanma Tarihi</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      placeholder="AA/YY"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleInputChange}
                      placeholder="123"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Kart Üzerindeki İsim</label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="Ad Soyad"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#CDA376] focus:border-[#CDA376]"
                      required
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => navigate("/end")}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Geri Dön
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#CDA376] text-white rounded-lg hover:bg-[#b48a63]"
            >
              Siparişi Tamamla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
