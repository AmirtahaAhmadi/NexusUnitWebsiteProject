import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import AuthLayout from './layout/AuthLayout';
import CoursesPageMain from './Pages/CoursesPageMain';
import MainPage from './Pages/MainPage';
import ProductDetail from './Pages/ProductDetail';
import BlogsLayout from './layout/BlogsLayout';
const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [
      { path: "/", element: <MainPage /> },
      {path:"/Auth", element:<AuthLayout />},
      { path: "/courses", element: <CoursesPageMain /> },
      { path: "/courseDetails", element: <ProductDetail /> },
      {path:"/Blog", element:<BlogsLayout />},
    ]
  }
]);

export default router;