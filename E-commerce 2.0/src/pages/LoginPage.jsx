
import React from 'react'
import useAuth from '../hooks/AuthHooks'

const LoginPage = () => {

  let { navigate, register, reset, handleSubmit, errors, LoginFrom } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-12 text-white">

          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Sky<span className="text-sky-400">Dart.</span>
            </h1>

            <div className="mt-24">
              <p className="text-sky-400 font-semibold tracking-widest text-sm uppercase">
                Welcome Back
              </p>

              <h2 className="text-4xl font-bold leading-tight mt-4">
                Your next great find is just a click away.
              </h2>

              <p className="text-slate-400 mt-5 leading-relaxed">
                Sign in to explore our collection, discover new products
                and enjoy a seamless shopping experience.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-6">
            <p className="text-sm text-slate-400">
              Discover more. Shop smarter.
            </p>
          </div>

        </div>

        {/* Right Section */}
        <div className="p-8 sm:p-12">

          {/* Header */}
          <div className="mb-9">

            <h1 className="md:hidden text-2xl font-bold text-slate-900 mb-10">
              Sky<span className="text-sky-500">Dart.</span>
            </h1>

            <h2 className="text-3xl font-bold text-slate-900">
              Sign In
            </h2>

            <p className="text-slate-500 mt-2 text-sm">
              Enter your credentials to access your account.
            </p>

          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit(LoginFrom)} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                {...register('email', {
                  required: 'email is required'
                })}
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition bg-slate-50 focus:bg-white"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <input
                {...register('password', {
                  required: 'password is required'
                })}
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition bg-slate-50 focus:bg-white"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                <input type="checkbox" className="accent-sky-500 w-4 h-4" />
                Remember me
              </label>

              <a
                href="/forgot-password"
                className="text-sky-600 font-semibold hover:text-sky-700 transition"
              >
                Forgot Password?
              </a>

            </div>

            {/* Login Button */}
            <button

              type="submit"
              className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-semibold hover:bg-sky-600 transition duration-300 shadow-md shadow-slate-200"
            >
              Sign In
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-xs text-slate-400 font-medium">
              OR CONTINUE WITH
            </span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          {/* Google Login UI */}
          <button
            type="button"
            className="w-full border border-slate-200 py-3.5 rounded-xl flex items-center justify-center gap-3 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition"
          >
            <span className="font-bold text-lg">G</span>
            Continue with Google
          </button>

          {/* Register */}
          <p className="text-center text-sm text-slate-500 mt-8">
            Don't have an account?{' '}

            <button
              onClick={() => navigate('/register')}
              className="text-sky-600 font-bold hover:text-sky-700 hover:underline"
            >
              Create Account
            </button>
          </p>

        </div>

      </div>
    </div>
  )
}

export default LoginPage
