import React, {useState} from 'react'
import { fakeApi } from '../../utils/fakeApi'
import { v4 as uuid } from 'uuid'

function readAsDataURL(file){
  return new Promise((res,rej)=>{
    const fr = new FileReader()
    fr.onload = ()=>res(fr.result)
    fr.onerror = rej
    fr.readAsDataURL(file)
  })
}

export default function AssetUploader({onDone}){
  const [loading, setLoading] = useState(false)

  async function handleFiles(files){
    setLoading(true)
    const arr = Array.from(files)
    for(const f of arr){
      const dataUrl = await readAsDataURL(f)
      const asset = {
        id: uuid(),
        name: f.name,
        type: f.type,
        size: f.size,
        dataUrl,
        tags: [],
        approved: false,
        createdAt: Date.now()
      }
      await fakeApi.uploadAsset(asset)
    }
    setLoading(false)
    onDone && onDone()
  }

  return (
    <div className="p-4 border-dashed border-2 rounded">
      <input type="file" multiple onChange={e=>handleFiles(e.target.files)} />
      <p className="text-sm text-muted mt-2">Upload images, logos, pdfs — small files for demo only.</p>
      {loading && <div className="mt-2">Uploading...</div>}
    </div>
  )
}