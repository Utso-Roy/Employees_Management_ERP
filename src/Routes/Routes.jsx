// src/Routes/Routes.jsx
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import LegacyRedirect from './LegacyRedirect';
import RootLayout from "../Layout/RootLayout";
import Error from "../Error/Error";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import Profile from "../pages/Profile/Profile";
import Landing from "../pages/Landing";
import NotFound from "../Error/NotFound";
import PrivateRoute from "../Private/PrivateRoute";
import SEO from '../Components/common/SEO';
import PageSkeleton from "../Components/common/PageSkeleton";
import menu, { dashboardPath } from "../config/menu";

const dashboardRoutes = menu.flatMap(({ path, label, legacy, load }) => {
  const Page = lazy(load);
  const loading = <><SEO title={label} description={"Loading " + label.toLowerCase() + "."} /><PageSkeleton /></>;
  const element = <Suspense key={path} fallback={loading}><Page /></Suspense>;
  return [
    path === dashboardPath ? { index: true, element } : { path, element },
    ...legacy ? [{ path: legacy, element: <LegacyRedirect to={path} /> }] : [],
  ];
});

export const router = createBrowserRouter([
  {
    path: "/", element: <RootLayout />, errorElement: <Error />,
    children: [
      { index: true, element: <Landing /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: dashboardPath, element: <PrivateRoute><DashboardLayout /></PrivateRoute>, errorElement: <Error />,
    children: [
      ...dashboardRoutes,
      { path: "products", element: <LegacyRedirect to="/dashboard/employees" /> },
      { path: "profile", element: <Profile /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  { path: "*", element: <main className="auth-shell"><NotFound /></main> },
]);
