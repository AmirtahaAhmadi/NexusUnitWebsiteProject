import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import LandingPageMain from './Components/LandingPage/LandingPageMain';
import CoursesPageMain from './Components/CoursesPage/CoursesPageMain';

const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [
      { path: "/", element: <LandingPageMain /> },
      { path: "/courses", element: <CoursesPageMain /> },
    ]
  }
]);

export default router;