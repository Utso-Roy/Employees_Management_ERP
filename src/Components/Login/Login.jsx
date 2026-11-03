import React, { useContext, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Link, useNavigate } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { signIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password!");
      return;
    }

    setLoading(true);

    try {
       await signIn(email, password);

      toast.success("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.message);
      toast.error("Login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 sm:p-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://i.ibb.co.com/GQtN1zh9/Tuntun-Store-Hold-Seller-Logo.png"
            alt="Tuntun Store"
            className="h-16 w-16 sm:h-20 sm:w-20 object-contain"
          />

        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6">
          Welcome Back
        </h2>
        <p className="text-center text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base">
          Login to access your store account
        </p>

        {/* Error Message */}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {/* Login Form */}
        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-4 sm:gap-6 w-full py-4 px-5"
        >
          {/* Email Field */}
          <InputText
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          {/* Password Field */}
          <div className="relative w-full">
            <InputText
              value={password}
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            label={loading ? "Logging in..." : "Login"}
            icon="pi pi-sign-in"
            className="p-button-rounded !bg-[#6679E0] w-full py-3 text-lg font-semibold mt-2"
            disabled={loading}
          />

          {/* Links */}
          <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-500 mt-2 gap-2 sm:gap-0">
            <a
              href="#"
              className="hover:text-indigo-500 transition text-center sm:text-left"
            >
              Forgot Password?
            </a>
            <Link
              to="/register"
              className="hover:text-indigo-500 transition text-center sm:text-right cursor-pointer"
            >
              Create Account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
