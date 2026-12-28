import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RegisterForm from "../Pages/RegisterForm";
import Home from "../Pages/Home";
import LoginForm from "../Pages/LoginForm";

const AppRoutes = () => {
    const router = createBrowserRouter([
    {
        path : '/',
        element : <RegisterForm />
    },
    {
        path : '/home',
        element : <Home />
    },
    {
        path : '/login',
        element : <LoginForm />

    }

   
])

return <RouterProvider router={router} />
}

export default AppRoutes