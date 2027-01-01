
import React from 'react'
import useAuth from '../hooks/AuthHooks'

const Register = () => {

  let { navigate, register, handleSubmit, errors, registerFrom } = useAuth()

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-2xl overflow-hidden shadow-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-12 text-white">

          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Sky<span className="text-sky-400">Dart.</span>
            </h1>

            <div className="mt-20">
              <p className="text-sky-400 font-semibold tracking-widest text-sm uppercase">
                Join SkyDart
              </p>

              <h2 className="text-4xl font-bold leading-tight mt-4">
                Start your journey with us.
              </h2>

              <p className="text-slate-400 mt-5 leading-relaxed">
                Create your account and explore a world of products
                picked to make your shopping experience better.
              </p>
            </div>

            {/* Decorative element */}
            <div className="mt-12 flex gap-3">
              <div className="w-12 h-1 bg-sky-400 rounded-full"></div>
              <div className="w-5 h-1 bg-slate-600 rounded-full"></div>
              <div className="w-5 h-1 bg-slate-600 rounded-full"></div>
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
          <div className="mb-8">

            <h1 className="md:hidden text-2xl font-bold text-slate-900 mb-8">
              Sky<span className="text-sky-500">Dart.</span>
            </h1>

            <h2 className="text-3xl font-bold text-slate-900">
              Create Account
            </h2>

            <p className="text-slate-500 mt-2 text-sm">
              Fill in your details to get started.
            </p>

          </div>

          {/* Register Form */}
          <form onSubmit={handleSubmit(registerFrom)} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <input
                {...register('name', {
                  required: 'name is required'
                })}
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition bg-slate-50 focus:bg-white"
              />

              {errors.name && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <input
                {...register('email', {
                  required: 'Email is required'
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
                  required: 'Password is required'
                })}
                type="password"
                placeholder="Create a password"
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition bg-slate-50 focus:bg-white"
              />

              {errors.password && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 text-sm text-slate-600">

              <input
                type="checkbox"
                className="accent-sky-500 w-4 h-4 mt-1"
              />

              <p>
                I agree to the{' '}
                <span className="text-sky-600 font-semibold cursor-pointer hover:underline">
                  Terms & Conditions
                </span>
              </p>

            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-semibold hover:bg-sky-600 transition duration-300 shadow-md shadow-slate-200"
            >
              Create Account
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

          {/* Google Register */}
          <button
            type="button"
            className="w-full border border-slate-200 py-3.5 rounded-xl flex items-center justify-center gap-3 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition"
          >
            <span className="font-bold text-lg">G</span>
            Sign up with Google
          </button>

          {/* Login */}
          <p className="text-center text-sm text-slate-500 mt-8">
            Already have an account?{' '}

            <button
              onClick={() => navigate('/')}
              className="text-sky-600 font-bold hover:text-sky-700 hover:underline"
            >
              Sign In
            </button>
          </p>

        </div>

      </div>
    </div>
  )
}

export default Register
