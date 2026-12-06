import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";
import AuthCard from "../AuthCard";
import PasswordField from "../PasswordField";
import { FormField } from "../Presentation";

const Register = () => {
  const { signUp } = useContext(AuthContext);
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
  });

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
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard title="Create your account" description="Set up your Employee Management profile." error={error}>
      <form onSubmit={handleRegister} aria-busy={loading}>
        <FormField id="register-name" label="Full name">
          <input className="field" id="register-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} />
        </FormField>
        <FormField id="register-email" label="Email address">
          <input className="field" id="register-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} />
        </FormField>
        <PasswordField id="register-password" autoComplete="new-password" value={formData.password} onChange={handleChange} />
        <FormField id="register-image" label="Profile image">
          <input className="field" id="register-image" name="image" type="file" accept="image/*" onChange={handleImageUpload} />
        </FormField>
        <button className="button" type="submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
      </form>
      <p className="mt-5 text-sm text-slate-600">
        Already have an account? <Link className="auth-link" to="/">Log in</Link>
      </p>
    </AuthCard>
  );
};

export default Register;
