
import React from 'react'

import useAuth from '../hooks/AuthHooks'

const Register = () => {

  let { navigate, register, handleSubmit, errors , registerFrom } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4 py-8">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            DevConnect
          </h1>

          <h2 className="text-xl font-semibold text-slate-700 mt-6">
            Create an Account
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Join our community and get started today.
          </p>
        </div>

        {/* Register Form */}
        <form onSubmit={handleSubmit(registerFrom)} className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>

            <input

              {...register('name', {
                required: 'name is required'
              })}
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          {errors.name && <p className='text-red-500'>{errors.name.message}</p>}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
            {...register('email'  ,{
              required : 'Email is required'
            })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {errors.email && <p className='text-red-500'>{errors.email.message}</p>}

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <input
              {...register('password' , {
                required : 'Password is required'
              })}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {errors.password && <p className='text-red-500'>{errors.password.message}</p>}

          {/* Terms */}
          <div className="flex items-start gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              className="accent-blue-600 mt-1"
            />

            <p>
              I agree to the{' '}
              <span className="text-blue-600 cursor-pointer">
                Terms & Conditions
              </span>
            </p>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
          >
            Create Account
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-slate-200"></div>
          <span className="text-sm text-slate-400">OR</span>
          <div className="flex-1 h-px bg-slate-200"></div>
        </div>

        {/* Google Register */}
        <button
          type="button"
          className="w-full border border-slate-300 py-3 rounded-lg flex items-center justify-center gap-3 text-slate-700 font-medium hover:bg-slate-50 transition"
        >
          <span className="font-bold text-lg">G</span>
          Sign up with Google
        </button>

        {/* Login a */}
        <p className="text-center text-sm text-slate-600 mt-8">
          Already have an account?{' '}
          <button onClick={() => navigate('/')} className="text-blue-600 font-semibold hover:underline">Sign in</button>
        </p>

      </div>
    </div>
  )
}

export default Register
