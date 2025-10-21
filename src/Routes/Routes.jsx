import { createBrowserRouter } from "react-router";
import Home from "../Components/Home/Home";
import RootLayout from "../Layout/RootLayout";
import Error from "../Error/Error";
import Sidebar from "../Components/Sidebar/Sidebar";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout></RootLayout>,
    errorElement : <Error></Error>,
    children: [
      {
        index: true,
        element : <Home></Home>,
      },
    ],
  },
]);
