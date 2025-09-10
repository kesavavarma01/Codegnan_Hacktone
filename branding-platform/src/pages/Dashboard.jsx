import React, { useEffect, useState } from 'react'
import { fakeApi } from '../utils/fakeApi'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [apps, setApps] = useState([])
  const [assets, setAssets] = useState([])

  async function load() {
    setApps(await fakeApi.getApplications())
    setAssets(await fakeApi.getAssets())
  }

  useEffect(() => { load() }, [])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 text-center">
          <p className="text-gray-700 text-lg">
            Please <span className="font-bold text-purple-600">login</span> as applicant, partner, or admin to see your dashboard.
          </p>
          <p className="text-sm text-gray-500 mt-2">(Use quick login in the header)</p>
        </div>
      </div>
    )
  }

  const myApps = apps.filter(a => (user.role === 'admin') ? true : (a.personal?.email === user.email))

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6">
      <h2 className="text-4xl font-extrabold text-purple-800 mb-8">📊 Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* My Applications */}
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h4 className="text-xl font-semibold text-purple-700 mb-4">📝 My Applications</h4>
          {myApps.length === 0 && (
            <div className="text-sm text-gray-500 mt-2">No applications found.</div>
          )}
          {myApps.map(a => (
            <div key={a.id} className="mt-4 p-4 border border-gray-200 rounded-lg hover:bg-purple-50 transition">
              <div className="font-medium text-lg">{a.business?.company || '—'}</div>
              <div className={`inline-block px-3 py-1 mt-2 text-xs font-semibold rounded-full ${
                a.status === 'approved' ? 'bg-green-100 text-green-600' :
                a.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                'bg-red-100 text-red-600'
              }`}>
                {a.status}
              </div>
              <div className="text-sm text-gray-500 mt-1">
                Submitted: {new Date(a.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Asset Summary */}
        <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
          <h4 className="text-xl font-semibold text-purple-700 mb-4">📦 Asset Summary</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Total Assets</span>
              <span className="text-lg font-bold text-purple-700">{assets.length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Approved</span>
              <span className="text-lg font-bold text-green-600">{assets.filter(x => x.approved).length}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Pending</span>
              <span className="text-lg font-bold text-yellow-500">{assets.filter(x => !x.approved).length}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}