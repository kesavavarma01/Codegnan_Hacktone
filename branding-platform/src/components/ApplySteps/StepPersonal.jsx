import React from 'react'
import { useForm } from 'react-hook-form'

export default function StepPersonal({ next, defaultValues={} }){
  const { register, handleSubmit } = useForm({ defaultValues })
  function onSubmit(data){ next({ personal: data }) }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <h3 className="text-2xl font-bold">Personal / Contact</h3>
      <div>
        <label className="block text-sm">Full name</label>
        <input {...register('name')} className="w-full border p-2 rounded mt-1" />
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input {...register('email')} type="email" className="w-full border p-2 rounded mt-1" />
      </div>
      <div>
        <label className="block text-sm">Phone</label>
        <input {...register('phone')} className="w-full border p-2 rounded mt-1" />
      </div>
      <div className="flex gap-2">
        <button type="submit" className="btn btn-filled">Next</button>
      </div>
    </form>
  )
}