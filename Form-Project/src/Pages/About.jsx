
import React from 'react'

const About = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-20">

      <div className="max-w-4xl mx-auto">

        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            About Us
          </span>

          <h1 className="text-4xl font-bold text-slate-900 mt-3">
            Who We Are
          </h1>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto leading-relaxed">
            AuthFlow is a simple platform designed to make account
            management easy, secure and accessible for everyone.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Our Mission
            </h2>
            <p className="text-slate-500 leading-relaxed">
              To provide users with a clean and simple experience
              while managing their accounts and personal information.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3">
              Our Vision
            </h2>
            <p className="text-slate-500 leading-relaxed">
              To build accessible digital experiences that put
              simplicity, usability and reliability first.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default About
