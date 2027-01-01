
import React from 'react'
import useAuth from '../hooks/AuthHooks'

const LoginPage = () => {

  let { navigate , register , reset , handleSubmit , errors , LoginFrom} = useAuth()
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            DevConnect
          </h1>

          <h2 className="text-xl font-semibold text-slate-700 mt-6">
            Welcome Back!
          </h2>

          <p className="text-sm text-slate-500 mt-2">
            Sign in to continue to your account.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(LoginFrom)} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <input
              {...register('email', {
                required: 'email is required'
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
              {...register('password', {
                required: 'password is required'
              })}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          {errors.password && <p className='text-red-500'>{errors.password.message}</p>}

          {/* Remember & Forgot Password */}
          <div className="flex items-center justify-between text-sm">

            <label className="flex items-center gap-2 text-slate-600">
              <input type="checkbox" className="accent-blue-600" />
              Remember me
            </label>

            <a
              to="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot Password?
            </a>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
          >
            Sign In
          </button>

        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-slate-200"></div>
          <span className="text-sm text-slate-400">OR</span>
          <div className="flex-1 h-px bg-slate-200"></div>
        </div>

        {/* Google Login UI */}
        <button
          type="button"
          className="w-full border border-slate-300 py-3 rounded-lg flex items-center justify-center gap-3 text-slate-700 font-medium hover:bg-slate-50 transition"
        >
          <span className="font-bold text-lg">G</span>
          Continue with Google
        </button>

        {/* Register */}
        <p className="text-center text-sm text-slate-600 mt-8">
          Don't have an account?{' '}

          <button onClick={() => navigate('/register')} className="text-blue-600 font-semibold hover:underline" >Sign Up</button>
        </p>

      </div>
    </div>
  )
}

export default LoginPage
