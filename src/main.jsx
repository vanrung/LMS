import React from 'react'
import ReactDom from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router-dom";
import router from './router/index.jsx'

ReactDom.createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
