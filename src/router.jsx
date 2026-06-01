import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import AuthLayout from "./pages/AuthLayout";
import BlogsLayout from "./pages/BlogsLayout";
import LandingPageMain from './Components/LandingPage/LandingPageMain';

const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [
     { path: "/", element: <LandingPageMain /> },
        {path:"/Auth",element:<AuthLayout/>},
      {path:"/Blog",element:<BlogsLayout/>},
    ]
  }
]);

export default router;
