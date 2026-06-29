import React, { useContext } from 'react';
import Layout from '../pages/layouts/Layout.jsx';
import Search from '../pages/Search.jsx';
import BookForm from '../pages/Bookform.jsx';
import BookDetail from '../pages/BookDetail.jsx';
import Register from '../pages/Register.jsx';
import Login from '../pages/Login.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from '../pages/Home.jsx';
import { AuthContext } from '../contexts/AuthContext.jsx';
import { Navigate } from 'react-router-dom';

export default function index() {
  let { authReady, user } = React.useContext(AuthContext);

  const isAuthenticated = !!user;

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: isAuthenticated ? <Home /> : <Navigate to='/login' />,
        },
        {
          path: '/search',
          element: isAuthenticated ? <Search /> : <Navigate to='/login' />,
        },
        {
          path: '/create',
          element: isAuthenticated ? <BookForm /> : <Navigate to='/login' />,
        },
        {
          path: '/edit/:id',
          element: isAuthenticated ? <BookForm /> : <Navigate to='/login' />,
        },
        {
          path: '/books/:id',
          element: isAuthenticated ? <BookDetail /> : <Navigate to='/login' />,
        },
        {
          path: '/register',
          element: !isAuthenticated ? <Register /> : <Navigate to='/' />,
        },
        {
          path: '/login',
          element: !isAuthenticated ? <Login /> : <Navigate to='/' />,
        },
        {
          path: '/adminDashboard',
          element: !isAuthenticated ? <Login /> : <Navigate to='/' />,
        },
      ],
    },
  ]);

  return authReady && <RouterProvider router={router} />;
}
