import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import AuthLayout from "./pages/AuthLayout";
import BlogsLayout from "./pages/BlogsLayout";
import LandingPageMain from './Components/LandingPage/LandingPageMain';
import CoursesPageMain from './Pages/CoursesPageMain';
import MainPage from './Pages/MainPage';
import ProductDetail from './Pages/ProductDetail';
const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [

        {path:"/",element:<MainPage/>},
        {path:"/Auth",element:<AuthLayout/>},
      {path:"/Blog",element:<BlogsLayout/>},
        { path: "/courses", element: <CoursesPageMain /> },
      { path: "courseDetails", element: <ProductDetail />, children: [
        {}
      ] }
    ]
  }
]);

export default router;
