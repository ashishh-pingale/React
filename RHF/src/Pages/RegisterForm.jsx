import { useState } from "react";
import { useForm } from "react-hook-form";

const RegisterForm = () => {

    const [users , setUser] = useState(()=>{
        return JSON.parse(localStorage.getItem('users'))
    })
    console.log("user state " , users)

    let { register, handleSubmit, reset, formState: { errors } } = useForm({
        mode:"onChange"
    })


    let formSubmit = (data) => {
        const updatedUser = [...users , data]
        setUser([...users , data])
        localStorage.setItem('user', JSON.stringify(updatedUser))
        console.log("user set in local storage")

    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">

            <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-white">
                        Create Account
                    </h1>
                    <p className="text-slate-400 mt-2 text-sm">
                        Join us today! Fill in your details below.
                    </p>
                </div>

                <form onSubmit={handleSubmit(formSubmit)} className="space-y-5">

                    {/* Full Name */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Full Name
                        </label>
                        <input
                            {...register('name', {
                                required: "Name is required",
                                pattern : {
                                    value : /^\S.*$/,
                                    message :"The Name cant start with Empty spaces"
                                }
                            })}
                            type="text"
                            placeholder="John Doe"
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                        />
                    </div>
                    {errors.name && <p className="text-red-500">*{errors.name.message}</p>}

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Email Address
                        </label>
                        <input
                            {...register('email', {
                                required: "Email is required",
                                pattern : {
                                    value : /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                    message: 'Please Enter valid Email'
                                }

                            })}
                            type="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                        />
                    </div>
                    {errors.email && <p className="text-red-500">*{errors.email.message}</p>}

                    {/* Contact Number */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Contact Number
                        </label>
                        <input
                            {...register('contact', {
                                required: "Contact is required",
                                minLength: {
                                    value: 10,
                                    message: "Minimum 10 Digits Required"
                                },
                                maxLength: {
                                    value: 10,
                                    message: "Maximum 10 Digits Required"
                                }



                            })}
                            type="text"
                            placeholder="+91 1234567890"
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                        />
                    </div>
                    {errors.contact && <p className="text-red-500">*{errors.contact.message}</p>}

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            Password
                        </label>
                        <input
                            {...register('password', {
                                required: "Name is required",
                                pattern:{
                                    value : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                    message : "Password must contain uppercase, lowercase, number, special character and at least 8 characters"
                                }
                            })}
                            type="password"
                            placeholder="Create a password"
                            className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
                        />
                    </div>

                    {errors.password && <p className="text-red-500">*{errors.password.message}</p>}

                    {/* Terms */}
                    <div className="flex items-start gap-2">
                        <input
                            {...register('terms',{
                                required :"You must accept the Terms & Conditions"
                            })}
                            type="checkbox"
                            className="w-4 h-4 mt-1 accent-indigo-500"
                        />
                        <p className="text-sm text-slate-400">
                            I agree to the
                            <a href="#" className="text-indigo-400 mx-1 hover:text-indigo-300">
                                Terms & Conditions
                            </a>
                        </p>
                    </div>
                    {errors.terms && <p className="text-red-500">*{errors.terms.message}</p>}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition duration-200"
                    >
                        Create Account
                    </button>

                </form>

                {/* Footer */}
                <p className="text-center text-sm text-slate-400 mt-8">
                    Already have an account?
                    <a href="#" className="text-indigo-400 font-medium ml-1 hover:text-indigo-300">
                        Sign In
                    </a>
                </p>

            </div>
        </div>
    );
};

export default RegisterForm;
