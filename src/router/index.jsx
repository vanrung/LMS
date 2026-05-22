import React from "react";
import Layout from "../pages/layouts/Layout.jsx";
import Search from "../pages/Search.jsx";
import Create from "../pages/Create.jsx";
import BookDetail from "../pages/BookDetail.jsx";

import {
  createBrowserRouter,
} from "react-router-dom";

import Home from "../pages/Home.jsx";

let router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "create",
        element: <Create />,
      },
      {
        path: "/books/:id",
        element: <BookDetail />,
      },
    ],
  },
]);
export default router;