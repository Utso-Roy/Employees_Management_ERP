// src/Private/PrivateRoute.jsx
import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../context/AuthContext";
import PageSkeleton from "../Components/common/PageSkeleton";
import SEO from "../Components/common/SEO";

export default function PrivateRoute({ children }) {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <><SEO title="Loading" description="Loading your HR workspace." /><PageSkeleton /></>;
  if (user) return children;
  return <Navigate to="/login" state={{ from: location }} replace />;
}
