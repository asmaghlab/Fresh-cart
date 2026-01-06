import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ToastContainer } from 'react-toastify';

// Global Styles
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Components
import Layout from './components/Layout/Layout';
import Home from './components/Home/Home';
import Categories from './components/Categories/Categories';
import Brands from './components/Brands/Brands';
import Products from './components/Products/Products';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Cart from './components/Cart/Cart';
import Checkout from './components/Checkout/Checkout';
import AllOrders from './components/AllOrder/AllOrders';
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import NotFound from './components/NotFound/NotFound';
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes';

// Context Providers
import TokenContextProvider from './components/TokenContext/TokenContext';
import CartContextProvider from './components/CartContext/CartContext';
import CounterContextProvider from './components/Context/CounterContext';
import {Provider} from 'react-redux'
import { stor } from './store';
// React Query setup
const queryClient = new QueryClient();

// Routes
const routes = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <ProtectedRoutes><Home /></ProtectedRoutes> },
      { path: 'categories', element: <ProtectedRoutes><Categories /></ProtectedRoutes> },
      { path: 'brands', element: <ProtectedRoutes><Brands /></ProtectedRoutes> },
      { path: 'products', element: <ProtectedRoutes><Products /></ProtectedRoutes> },
      { path: 'productdetails/:id/:categoryId', element: <ProtectedRoutes><ProductDetails /></ProtectedRoutes> },
      { path: 'cart', element: <ProtectedRoutes><Cart /></ProtectedRoutes> },
      { path: 'checkout', element: <ProtectedRoutes><Checkout /></ProtectedRoutes> },
      { path: 'allOrders', element: <ProtectedRoutes><AllOrders /></ProtectedRoutes> },
      { path: 'login', element: <Login /> },
      { path: 'register', element: <Register /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

// Render
createRoot(document.getElementById('root')).render(

  <Provider store={stor}>

  <QueryClientProvider client={queryClient}>
    <TokenContextProvider>
      <CartContextProvider>
        <CounterContextProvider>
          <RouterProvider router={routes} />
          <ToastContainer />
        </CounterContextProvider>
      </CartContextProvider>
    </TokenContextProvider>
    <ReactQueryDevtools />
  </QueryClientProvider>


  </Provider>

);
