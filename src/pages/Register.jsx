import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== confirmPassword) {
      alert("Şifrələr uyğun gəlmir ❌");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      alert("Şifrə ən azı 6 simvol olmalıdır ❌");
      setIsLoading(false);
      return;
    }

    try {
      const newUser = {
        email,
        password,
        registeredAt: new Date().toISOString()
      };
      
      // User məlumatlarını qeydiyyat üçün localStorage-da saxla
      localStorage.setItem("user", JSON.stringify(newUser));
      
      // Login statusu və auth token
      localStorage.setItem("authToken", "registered_user_token");
      localStorage.setItem("isLoggedIn", "true");
      
      // Hazırki sessiya üçün user məlumatlarını sessionStorage-a saxla
      sessionStorage.setItem("currentUser", JSON.stringify({
        email: email,
        loginTime: new Date().toISOString()
      }));
      
      alert("Qeydiyyat tamamlandı ✅");
      
      const from = location.state?.from;
      const returnPath = location.state?.returnPath;
      const itemData = location.state?.itemData;
      
      if (returnPath && itemData) {
        navigate(returnPath, { state: itemData });
      } else if (from) {
        navigate("/menu");
      } else {
        navigate("/");
      }
      
    } catch (error) {
      alert("Xəta baş verdi ❌");
      console.error("Register error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#759288]">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-xl shadow-md w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-[#094531]">Register</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#7aad9c]"
          required
          disabled={isLoading}
        />

        <input
          type="password"
          placeholder="Şifrə (ən azı 6 simvol)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#7aad9c]"
          required
          minLength={6}
          disabled={isLoading}
        />

        <input
          type="password"
          placeholder="Şifrə təkrar"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#7aad9c]"
          required
          disabled={isLoading}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#7aad9c] text-white py-2 rounded-md hover:bg-[#2a8d6c] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Qeydiyyat edilir..." : "Qeydiyyatdan Keç"}
        </button>

        <p className="text-sm text-center">
          Artıq hesabın var?{" "}
          <span
            className="text-[#bc6d18] cursor-pointer font-bold hover:underline"
            onClick={() => navigate("/login", { state: location.state })}
          >
            Giriş Et
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;