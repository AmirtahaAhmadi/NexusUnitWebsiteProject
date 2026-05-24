import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import LandingPageMain from './Components/LandingPage/LandingPageMain';

const router = createBrowserRouter([
  {
    path: "/", element: <MainLayout />, children: [
      { path: "/", element: <LandingPageMain /> },
    ]
  }
]);

export default router;