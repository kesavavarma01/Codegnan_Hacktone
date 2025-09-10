import React, { useEffect, useState } from 'react'
import AssetUploader from '../components/common/AssetUploader'
import AssetCard from '../components/common/AssetCard'
import { fakeApi } from '../utils/fakeApi'
import { useAuth } from '../context/AuthContext'

// Import images from src/assets
import eStoreImg from '../assets/e-store.png'
import eCommerceImg from '../assets/e-commerce.png'
import styleShopImg from '../assets/styleshope.png'

export default function Assets() {
  const [assets, setAssets] = useState([])
  const [q, setQ] = useState('')
  const { user } = useAuth()

  async function load() {
    const a = await fakeApi.getAssets()

    // Show placeholder/demo images if no assets exist
    if (!a.length) {
      setAssets([
        { id: 1, name: 'E-Store', type: 'image', url: eStoreImg },
        { id: 2, name: 'E-Commerce', type: 'image', url: eCommerceImg },
        { id: 3, name: 'Style Shop', type: 'image', url: styleShopImg }
      ])
    } else {
      setAssets(a)
    }
  }

  useEffect(() => { load() }, [])

  const filtered = assets.filter(a => a.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="min-h-screen p-6"
         style={{
           background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 50%, #fad0c4 100%)"
         }}>
     
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-extrabold text-white drop-shadow-lg">Asset Library</h2>
        <div>
          <input
            placeholder="Search assets..."
            value={q}
            onChange={e => setQ(e.target.value)}
            className="p-2 rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      {/* Upload button */}
      {(user && (user.role === 'partner' || user.role === 'admin')) && (
        <div className="mb-6">
          <AssetUploader
            onDone={load}
            className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg shadow-lg transition"
          />
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filtered.map(a => (
          <AssetCard
            key={a.id}
            asset={a}
            showAdmin={user && user.role === 'admin'}
            onDeleted={load}
            onUpdated={load}
          />
        ))}
      </div>

      {/* No assets message */}
      {filtered.length === 0 && (
        <div className="text-white mt-6 text-center text-lg font-semibold bg-black/30 p-4 rounded-lg shadow">
          No assets found. Upload some (login as partner or admin) or search above.
        </div>
      )}
    </div>
  )
}