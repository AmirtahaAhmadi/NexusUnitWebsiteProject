import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import AuthLayout from './layout/AuthLayout';
import CoursesPageMain from './Pages/CoursesPageMain';
import MainPage from './Pages/MainPage';
import ProductDetail from './Pages/ProductDetail';
import BlogsLayout from './layout/BlogsLayout';
import DashboardLayout from './Pages/DashboardLayout';
const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [
      { path: "/", element: <MainPage /> },
      { path: "/auth", element: <AuthLayout /> },
      { path: "/courses", element: <CoursesPageMain /> },
      { path: "/courseDetails", element: <ProductDetail /> },
      { path: "/blog", element: <BlogsLayout /> },
      { path: "/BlogDetail/:id", element: <BlogDetails /> },
      {
        path: "/dashboard", element: <DashboardLayout />, children: [
          {},
        ]
      },
    ]
  }
]);

export default router;