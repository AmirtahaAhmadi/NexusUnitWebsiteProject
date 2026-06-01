import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./pages/AuthLayout";
import BlogsLayout from "./pages/BlogsLayout";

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
