import React from 'react'

export default function StepReview({ data={}, back, submit }){
  const personal = data.personal || {}
  const business = data.business || {}

  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">Review & Submit</h3>
      <div className="p-4 border rounded">
        <h4 className="font-semibold">Personal</h4>
        <div className="text-sm">Name: {personal.name}</div>
        <div className="text-sm">Email: {personal.email}</div>
        <div className="text-sm">Phone: {personal.phone}</div>
      </div>

      <div className="p-4 border rounded">
        <h4 className="font-semibold">Business</h4>
        <div className="text-sm">Company: {business.company}</div>
        <div className="text-sm">Website: {business.website}</div>
        <div className="text-sm">Description: {business.description}</div>
        {business.logo && <img src={business.logo.dataUrl} alt="logo" className="h-24 mt-2" />}
      </div>

      <div className="flex gap-2">
        <button onClick={back} className="btn">Back</button>
        <button onClick={submit} className="btn btn-filled">Submit Application</button>
      </div>
    </div>
  )
}