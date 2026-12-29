import { ToastContainer, toast } from 'react-toastify';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import React from 'react'
import MainLayout from "../layout/MainLayout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import ShowUsers from "../Pages/ShowUsers";

const AppRoutes = () => {

    let router = createBrowserRouter([
        {
           path : '/',
           element : <MainLayout />,
           children:  [
            {
                path : '',
                element: <RegisterForm />
            },
            {
                path : 'contact',
                element: <Contact />
            },
            {
                path : 'about',
                element: <About />
            },
            {
                path : 'login',
                element: <LoginForm />
            },
            {
                path : '/home',
                element: <Home />
            },
            {
                path : '/users',
                element: <ShowUsers />
            },

           ]
        }
    ])

    return <>
    <RouterProvider router={router} />
    <ToastContainer />
    </>

}

export default AppRoutes