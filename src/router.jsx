import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import CoursesPageMain from './Pages/CoursesPageMain';
import MainPage from './Pages/MainPage';
import ProductDetail from './Pages/ProductDetail';
const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [
      { path: "/", element: <MainPage /> },
      { path: "/courses", element: <CoursesPageMain /> },
      { path: "courseDetails", element: <ProductDetail /> },
    ]
  }
]);

export default router;