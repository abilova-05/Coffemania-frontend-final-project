import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      
      if (storedUser && storedUser.email === email && storedUser.password === password) {
        // Yalnız auth token və login statusu saxla
        localStorage.setItem("authToken", "logged_in_user_token");
        localStorage.setItem("isLoggedIn", "true");
        
        // User məlumatlarını sessionStorage-a köçür (logout zamanı silinəcək)
        sessionStorage.setItem("currentUser", JSON.stringify({
          email: email,
          loginTime: new Date().toISOString()
        }));
        
        alert("Uğurla giriş etdiniz ✅");
        
        const from = location.state?.from;
        const returnPath = location.state?.returnPath;
        const itemData = location.state?.itemData;
        
        if (returnPath && itemData) {
          navigate(returnPath, { state: itemData });
        } else if (from === "wishlist" || from === "cart") {
          navigate("/menu");
        } else {
          navigate("/");
        }
        
      } else {
        alert("Email və ya şifrə yalnışdır ❌");
      }
    } catch (error) {
      alert("Giriş zamanı xəta baş verdi ❌");
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#c8a987]">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-[#7a4207]">Login</h2>
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#d7934a]"
          required
          disabled={isLoading}
        />
        
        <input
          type="password"
          placeholder="Şifrə"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#d7934a]"
          required
          disabled={isLoading}
        />
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#d7934a] text-white py-2 rounded-md hover:bg-[#bc6d18] transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Giriş edilir..." : "Giriş Et"}
        </button>
        
        <p className="text-sm text-center">
          Hesabın yoxdur?{" "}
          <span
            className="text-[#2a8d6c] cursor-pointer font-bold hover:underline"
            onClick={() => navigate("/register", { state: location.state })}
          >
            Qeydiyyatdan keç
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;