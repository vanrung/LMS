import React from 'react';
import ReactDom from 'react-dom/client';
import './index.css';
import Router from './router/index.jsx';
import { ThemeContextProvider } from './contexts/ThemeContext';
import { AuthContextProvider } from './contexts/AuthContext.jsx';

ReactDom.createRoot(document.getElementById('root')).render(
  <AuthContextProvider>
    <ThemeContextProvider>
      <Router />
    </ThemeContextProvider>
  </AuthContextProvider>,
);
