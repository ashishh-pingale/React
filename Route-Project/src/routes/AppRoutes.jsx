import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import React from 'react'
import MainLayout from "../Components/MainLayout";
import Home from "../Components/Home";
import About from "../Components/About";
import Contact from "../Components/Contact";

;

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
        path : '/',
        element : <MainLayout />,
        children : [
            {
                path : '',
                element : <Home />
            },
            {
                path : 'about',
                element : <About />
            },
            {
                path :'contact',
                element : <Contact />
            }
        ]
    }
  ])

  return <RouterProvider router={router} />
}

export default AppRoutes