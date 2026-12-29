import React, { useContext } from 'react'
import { UserContext } from '../Context/UserContext'

const UserCard = ({user}) => {
    
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

      {/* Profile */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 text-xl font-bold">
          A
        </div>

        <div>
          <h2 className="font-semibold text-lg text-slate-900">
            {user.name}
          </h2>
          <p className="text-sm text-slate-500">
            {user.email}
          </p>
        </div>
      </div>

      {/* User Info */}
      <div className="border-t border-slate-100 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Role</span>
          <span className="font-medium text-slate-700">Student</span>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-slate-500">Status</span>
          <span className="px-2.5 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
            Active
          </span>
        </div>
      </div>

      {/* Action */}
      <button className="w-full mt-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors">
        View Profile
      </button>

    </div>
  )
}

export default UserCard
