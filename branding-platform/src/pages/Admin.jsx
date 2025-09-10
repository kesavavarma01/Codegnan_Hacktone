import React, {useEffect, useState} from 'react'
import { fakeApi } from '../utils/fakeApi'

export default function Admin(){
  const [apps, setApps] = useState([])
  const [assets, setAssets] = useState([])

  async function load(){
    setApps(await fakeApi.getApplications())
    setAssets(await fakeApi.getAssets())
  }

  useEffect(()=>{ load() }, [])

  async function toggleApp(id, status){
    await fakeApi.updateApplication(id, { status })
    load()
  }

  return (
    <div>
      <h2 className="text-2xl font-bold">Admin Panel</h2>
      <section className="mt-6">
        <h4 className="font-semibold">Applications</h4>
        {apps.length===0 && <div className="text-muted mt-2">No applications yet.</div>}
        {apps.map(a=> (
          <div key={a.id} className="p-3 border rounded mt-2">
            <div className="font-medium">{a.business?.company || '—'}</div>
            <div className="text-sm text-muted">Submitted: {new Date(a.createdAt).toLocaleString()}</div>
            <div className="flex gap-2 mt-2">
              <button className="btn" onClick={()=>toggleApp(a.id, 'review')}>Mark Review</button>
              <button className="btn btn-filled" onClick={()=>toggleApp(a.id, 'approved')}>Approve</button>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-6">
        <h4 className="font-semibold">Assets</h4>
        <div className="grid-3 mt-2">
          {assets.map(a=> (
            <div key={a.id} className="border p-2 rounded">
              {a.type.startsWith('image') ? <img src={a.dataUrl} className="h-36 object-cover rounded" /> : <div className="h-36 flex items-center justify-center">No preview</div>}
              <div className="mt-2 font-medium">{a.name}</div>
              <div className="text-muted text-sm">Approved: {a.approved ? 'Yes' : 'No'}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}