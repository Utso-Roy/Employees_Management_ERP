// src/Components/Login/Login.jsx
import SEO from '../../Components/common/SEO';
import { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";
import AuthCard from "../AuthCard";
import PasswordField from "../PasswordField";
import { FormField } from "../Presentation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const { signIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const { state } = useLocation();

  async function handleLogin(event) {
    event.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Enter both your email address and password.");
      return;
    }

    setPending(true);
    try {
      await signIn(email, password);
      toast.success("Logged in successfully");
      navigate(state?.from || "/dashboard", { replace: true });
    } catch (error) {
      const invalidCredentials = ["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(error.code);
      setError(invalidCredentials ? "The email address or password is incorrect." : "Could not log in. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthCard title="Welcome back" description="Log in to manage your HR workspace." error={error}>
      <SEO title="Log in" description="Sign in to your PeopleOps HR workspace." path="/login" privatePage={false} />
      <form onSubmit={handleLogin} aria-busy={pending}>
        <FormField id="login-email" label="Email address">
          <input id="login-email" className="field" name="email" type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} />
        </FormField>
        <PasswordField id="login-password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
        <button className="button" type="submit" disabled={pending}>{pending ? "Logging in…" : "Log in"}</button>
      </form>
      <p className="mt-5 text-sm text-slate-600">
        Need an account? <Link className="auth-link" to="/register">Create an account</Link>
      </p>
    </AuthCard>
  );
}
