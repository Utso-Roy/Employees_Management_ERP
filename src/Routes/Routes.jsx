import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Error from "../Error/Error";
import DashboardLayout from "../Layout/DashboardLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import Products from "../pages/Dashboard/Products";
import Profile from "../pages/Profile/Profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Login />
      },
      {
        path: "register", 
        element: <Register />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: '/dashboard/products',
        element: <Products></Products>
      },
      {
        path: '/dashboard/profile',
        element: <Profile></Profile>
      }
    ],
  },
]);
