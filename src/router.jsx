import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import MainPage from './Pages/MainPage';
const router = createBrowserRouter([
  {
    path: "/", element: <MainPage />, children: [
      { path: "/", element: '' },
    ]
  }
]);

export default router;