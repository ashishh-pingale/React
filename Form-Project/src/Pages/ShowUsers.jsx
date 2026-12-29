import React, { useContext } from 'react'
import UserCard from '../components/UserCard'
import { UserContext } from '../Context/UserContext'

const ShowUsers = ({user}) => {

    const {users} = useContext(UserContext)
    


  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="max-w-6xl mx-auto">

        {/* Page Header */}
        <div className="mb-10">
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            Community
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            Our Users
          </h1>
          <p className="text-slate-500 mt-2">
            Meet the people who are part of our community.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search users..."
            className="w-full md:w-96 px-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* User Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {
            users.map((val , index) =>{
                return <UserCard key={index} user={val} />

            })
          }
          
        </div>
      </div>
    </div>
  )
}

export default ShowUsers
