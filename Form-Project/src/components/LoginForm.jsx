import { useState } from "react";
import { set, useForm } from "react-hook-form";
import { NavLink, useNavigate } from 'react-router'
import { toast } from "react-toastify";


const LoginForm = () => {

    const navigate = useNavigate()

    let { register, reset, handleSubmit, formState: { errors } } = useForm()
    const users = JSON.parse(localStorage.getItem('Users')) || [];
    //Logic
    const userData = (data) => {
    const user = users.find((item) => item.email === data.email)

    if (user) {
        console.log('User Found')
        if (user.password === data.password) {
            navigate('/home')
            toast.success('User Logged in Successfully')
        }
        else{
            toast.error('Access Denied')
        }
    }
    else{
        toast.error('Use Not Found')
    }

    }



    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-white">
                        Welcome Back
                    </h1>
                    <p className="text-slate-400 mt-2 text-sm">
                        Enter your credentials to access your account.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(userData)} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Email Address
                        </label>
                        <input
                            {...register('email', {
                                required: 'Please Enter Your Email',
                                pattern: {
                                    value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
                                    message: 'Enter a Valid Email'
                                }
                            })}
                            type="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-slate-300">
                                Password
                            </label>
                            <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300">
                                Forgot password?
                            </a>
                        </div>

                        <input
                            {...register('password', {
                                required: "Please Enter Your Password"

                            })}
                            type="password"
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                        />
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm text-slate-400">
                            <input
                                
                                type="checkbox"
                                className="w-4 h-4 accent-indigo-500"
                            />
                            Remember me
                        </label>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                        Sign In
                    </button>

                </form>

                {/* Footer */}
                <p className="text-center text-sm text-slate-400 mt-8">
                    Don't have an account?
                    <NavLink to={'/'} className="text-indigo-400 font-medium ml-1 hover:text-indigo-300" >Sign Up</NavLink>

                </p>

            </div>
        </div>
    );
};

export default LoginForm;
