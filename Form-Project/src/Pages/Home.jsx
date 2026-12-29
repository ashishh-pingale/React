
import React from 'react'
import { useNavigate } from 'react-router'

const Home = () => {

    let navigate = useNavigate() 

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

      <div className="max-w-3xl text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-medium mb-6">
          Welcome to AuthFlow
        </span>

        <h1 className="text-5xl font-bold text-slate-900 leading-tight">
          Build Your Account.
          <span className="text-blue-600"> Start Your Journey.</span>
        </h1>

        <p className="text-slate-500 text-lg mt-6 leading-relaxed">
          A simple platform to manage your account, explore features
          and stay connected. Get started by creating your account today.
        </p>

        <div className="flex justify-center gap-4 mt-8">
          <button onClick={() => navigate('/')} className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
            Get Started
          </button>

          <button className="px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-white transition">
            Learn More
          </button>
        </div>
      </div>

    </div>
  )
}

export default Home
