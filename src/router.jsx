import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import MainPage from './Pages/MainPage';
import ProductDetail from './Pages/ProductDetail';
const router = createBrowserRouter([
  {
    path: "/", element: <MainPage />, children: [
      { path: "/", element: '' },
    ]
    
  },
   {
    path: "ProductDetail", element: <ProductDetail/>, children: [

    ]
    
  }


]);

export default router;