import React, {useState} from 'react'
import { useForm } from 'react-hook-form'
import { v4 as uuid } from 'uuid'

export default function StepBusiness({ next, back, defaultValues={} }){
  const { register, handleSubmit } = useForm({ defaultValues })
  const [logoName, setLogoName] = useState(defaultValues?.business?.logoName || '')

  function onSubmit(data){
    next({ business: data })
  }

  async function handleLogo(e){
    const f = e.target.files[0]
    if(!f) return
    const fr = new FileReader()
    fr.onload = ()=>{
      // store small data url as logo inside business.logoDataUrl
      const logo = { name: f.name, dataUrl: fr.result }
      next({ business: { ...(defaultValues.business||{}), logo } })
      setLogoName(f.name)
    }
    fr.readAsDataURL(f)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="text-2xl font-bold">Business / Brand</h3>
      <div>
        <label className="block text-sm">Company / Brand name</label>
        <input {...register('company')} className="w-full border p-2 rounded mt-1" />
      </div>
      <div>
        <label className="block text-sm">Website</label>
        <input {...register('website')} className="w-full border p-2 rounded mt-1" />
      </div>
      <div>
        <label className="block text-sm">Short description</label>
        <textarea {...register('description')} className="w-full border p-2 rounded mt-1" />
      </div>
      <div>
        <label className="block text-sm">Upload brand logo (optional)</label>
        <input type="file" onChange={handleLogo} className="mt-2" />
        {logoName && <div className="text-sm text-muted mt-1">Uploaded: {logoName}</div>}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={back} className="btn">Back</button>
        <button type="submit" className="btn btn-filled">Next</button>
      </div>
    </form>
  )
}