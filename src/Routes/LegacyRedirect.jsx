// src/Routes/LegacyRedirect.jsx
import { Navigate, useLocation } from "react-router";

export default function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: to, search, hash }} replace />;
}
