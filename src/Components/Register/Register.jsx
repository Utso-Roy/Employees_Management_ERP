import React, { useContext, useState } from "react";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";
import { Link, useNavigate } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const { signUp } = useContext(AuthContext);
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const { name, email, password, image } = formData;

    if (!name || !email || !password || !image) {
      setError("Please fill out all fields including profile image!");
      return;
    }

    setLoading(true);

    try {
      const imageData = new FormData();
      imageData.append("image", image);

      const res = await fetch(
        `https://api.imgbb.com/1/upload?key=a2bba992df1aac5264ec036018c2438b`,
        {
          method: "POST",
          body: imageData,
        }
      );

      const imgData = await res.json();

      if (!imgData.success) {
        throw new Error("Image upload failed!");
      }

      const imageURL = imgData.data.url;

      const userCredential = await signUp(email, password);
      const currentUser = userCredential.user;

      await updateProfile(currentUser, {
        displayName: name,
        photoURL: imageURL,
      });

      toast.success("Registration successful!");
      navigate('/dashboard')
    } catch (err) {
      console.error(err);
      setError(err.message);
      toast.error("Registration failed!");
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

        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-4 sm:mb-6">
          Create Your Account
        </h2>
        <p className="text-center text-gray-500 mb-4 sm:mb-6 text-sm sm:text-base">
          Join us and start your journey today!
        </p>

        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <form
          onSubmit={handleRegister}
          className="flex flex-col gap-4 sm:gap-5"
        >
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

          {/* Password Field */}
          <div className="relative">
            <InputText
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-indigo-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Profile Image Upload */}
                    <InputText

            type="file"
            name="image"
            accept="image/*"
            onChange={handleImageUpload}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />

          <Button
            type="submit"
            label={loading ? "Registering..." : "Register"}
            icon="pi pi-user-plus"
            className="p-button-rounded p-button-success w-full py-3 text-lg font-semibold mt-2"
            disabled={loading}
          />

          <div className="flex justify-center text-sm text-gray-500 mt-2">
            <p>
              Already have an account?{" "}
              <Link
                to="/"
                className="text-[#6679E0] font-semibold hover:underline"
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
