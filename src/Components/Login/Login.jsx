import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Link, useNavigate } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa"; // react-icons for eye icon

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // toggle state
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Please enter both username and password!");
      return;
    }

    setLoading(true);

    if (username === "admin" && password === "123456") {
      setTimeout(() => {
        setLoading(false);
        navigate("/dashboard");
      }, 1000);
    } else {
      setTimeout(() => {
        setLoading(false);
        setError("Invalid username or password!");
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-50 px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 sm:p-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://i.ibb.co/0Wjv7Cx/bkash.png"
            alt="Store Logo"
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

        {/* Show error if any */}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4 sm:gap-6 w-full py-4 px-5">
          {/* Username */}
          <InputText
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          {/* Password with custom show/hide icon */}
          <div className="relative w-full">
            <InputText
              value={password}
              type={showPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
            {/* Eye icon */}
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
            className="p-button-rounded p-button-primary w-full py-3 text-lg font-semibold mt-2"
            disabled={loading}
          />

          {/* Links */}
          <div className="flex flex-col sm:flex-row justify-between text-sm text-gray-500 mt-2 gap-2 sm:gap-0">
            <a href="#" className="hover:text-indigo-500 transition text-center sm:text-left">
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
