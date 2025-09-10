import React from 'react'

export default function Footer(){
  return (
    <footer className="border-t py-6 mt-8">
      <div className="container text-center text-sm text-muted">
        © {new Date().getFullYear()} Brand Portal — demo hackathon frontend. All actions are simulated locally.
      </div>
    </footer>
  )
}