import React, { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AuthLayout from '../layout/AuthLayout'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import MainLayout from '../layout/MainLayout'
import HomePage from '../pages/HomePage'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import { addUser } from '../features/AuthSlice'
import PublicProtected from './Protected/PublicProtected'
import MainProtected from './Protected/MainProtected'
import ShopPage from '../pages/ShopPage'
import About from '../pages/AboutPage'
import AboutPage from '../pages/AboutPage'

const AppRoutes = () => {

    let dispatch = useDispatch()

    const hydrateUser = () => {
        console.log('Hydration proccessed')
        let loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))

        if (!loggedInUser) {
            toast.error('Unauthorized User')
            return
        }

        dispatch(addUser(loggedInUser))

    }

    useEffect(() => {
        hydrateUser()
    }, [])

    let router = createBrowserRouter([
        {
            path: '/',
            element: <PublicProtected />,
            children: [
                {
                    path: '/',
                    element: <AuthLayout />,
                    children: [
                        {
                            path: '',
                            element: <LoginPage />
                        },
                        {
                            path: 'register',
                            element: <RegisterPage />
                        }
                    ]
                }
            ]
        },
        {
            path: "/main",
            element: <MainProtected />,
            children: [
                {
                    path: '/main',
                    element: <MainLayout />,
                    children: [
                        {
                            path: "",
                            element: <HomePage />

                        },
                        {
                            path: 'shop',
                            element : <ShopPage />
                        },
                        {
                            path : "about",
                            element : <AboutPage />
                        }
                    ]
                }
            ]

        }
    ])
    return <RouterProvider router={router} />


}

export default AppRoutes