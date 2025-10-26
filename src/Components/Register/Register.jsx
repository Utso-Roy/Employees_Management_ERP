import React, { useState } from "react";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { FileUpload } from "primereact/fileupload";
import { Link } from "react-router";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    image: null, 
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle image upload
  const handleImageUpload = (event) => {
    const file = event.files[0];
    setFormData({ ...formData, image: file });
  };

  // handle form submit
  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    const { name, email, username, password, confirmPassword, image } = formData;

    if (!name || !email || !username || !password || !confirmPassword || !image) {
      setError("Please fill out all fields including profile image!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Registration successful!");
      console.log("Form Data:", formData);
    }, 1000);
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
          Create Your Account
        </h2>
        <p className="text-center text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base">
          Join us and start your journey today!
        </p>

        {/* Show error */}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        {/* Register Form */}
        <form onSubmit={handleRegister} className="flex  flex-col gap-4 sm:gap-5">
          <InputText
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          <InputText
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          <InputText
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
            className="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          <Password
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            toggleMask
            inputClassName="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          <Password
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            toggleMask
            inputClassName="w-full border border-gray-300 rounded-lg px-3 py-3 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
          />

          {/* 👇 Profile Image Upload */}
          <FileUpload
            mode="basic"
            name="image"
            accept="image/*"
            customUpload
            chooseLabel="Upload Profile Image"
            onSelect={handleImageUpload}
            className="w-full"
          />

          <Button
            type="submit"
            label={loading ? "Registering..." : "Register"}
            icon="pi pi-user-plus"
            className="p-button-rounded p-button-success w-full py-3 text-lg font-semibold mt-2"
            disabled={loading}
          />

          {/* Links */}
          <div className="flex justify-center text-sm text-gray-500 mt-2">
            <p>
              Already have an account?{" "}
              <Link
                to="/"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
