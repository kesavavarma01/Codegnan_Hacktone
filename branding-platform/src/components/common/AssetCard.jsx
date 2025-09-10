import React from 'react'

export default function AssetCard({ asset, showAdmin, onDeleted, onUpdated }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
      {asset.type === 'image' && (
        <img
          src={asset.url}  // ✅ Now displays imported image path
          alt={asset.name}
          className="w-full h-auto rounded-lg mb-2"
        />
      )}
      <h3 className="text-lg font-bold">{asset.name}</h3>
      
      {/* Example admin actions */}
      {showAdmin && (
        <div className="flex gap-2 mt-2">
          <button
            onClick={onUpdated}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Update
          </button>
          <button
            onClick={onDeleted}
            className="bg-red-500 text-white px-3 py-1 rounded"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  )
}