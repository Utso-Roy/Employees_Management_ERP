import { createBrowserRouter } from "react-router";
import RootLayout from "../Layout/RootLayout";
import Error from "../Error/Error";
import DashboardLayout from "../Layout/DashboardLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../Components/Login/Login";
import Register from "../Components/Register/Register";
import Products from "../pages/Dashboard/Products";
import Profile from "../pages/Profile/Profile";
import EmployeeDelivery from "../pages/Dashboard/EmployeeDelivery";
import Sales from "../pages/Dashboard/Sales";
import Returns from "../pages/Dashboard/Returns";
import Accounting from "../pages/Dashboard/Accounting";
import Reports from "../pages/Dashboard/Reports";
import AddProducts from "../pages/Dashboard/AddProducts";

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
      },
      {
        path: '/dashboard/employeeDelivery',
        element: <EmployeeDelivery></EmployeeDelivery>
      },
      {
        path: '/dashboard/sales',
        element: <Sales></Sales>
      },
      {
        path: '/dashboard/returns',
        element: <Returns></Returns>
      }
      ,
      {
        path: '/dashboard/accounting',
        element: <Accounting></Accounting>
      }
      ,
      {
        path: '/dashboard/reports',
        element: <Reports></Reports>
      }
      ,
      {
        path: '/dashboard/addProducts',
        element: <AddProducts></AddProducts>
      }
    ],
  },
]);
