import React from 'react'

export default function Logo({className}){
  return (
    <img src="/logo.svg" alt="Brand Portal" className={className || 'w-10 h-10'} />
  )
}