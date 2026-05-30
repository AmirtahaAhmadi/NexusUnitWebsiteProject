import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import BlogsLayout from "./layout/BlogsLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [{ path: "/", element: "" },
      {path:"/Auth",element:<AuthLayout/>},
      {path:"/Blog",element:<BlogsLayout/>}
    ],
  },
]);

export default router;
