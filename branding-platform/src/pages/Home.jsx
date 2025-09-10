import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400">
      {/* Hero Section */}
      <section className="py-20 text-center text-white">
        <h1 className="text-5xl font-extrabold drop-shadow-lg animate-fadeIn">
          🌟 Branding & Application Platform
        </h1>
        <p className="mt-4 text-lg max-w-2xl mx-auto text-white/90">
          Showcase your brand assets, manage approvals, and accept partner or
          service applications — demo frontend.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            to="/apply"
            className="px-6 py-3 rounded-full font-semibold shadow-lg bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white hover:scale-105 transition-transform duration-300"
          >
            🚀 Apply Now
          </Link>
          <Link
            to="/assets"
            className="px-6 py-3 rounded-full font-semibold shadow-lg bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 text-white hover:scale-105 transition-transform duration-300"
          >
            📂 Explore Assets
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 px-6">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Link
            to="/assets"
            className="p-6 rounded-2xl shadow-xl bg-gradient-to-br from-purple-400 to-pink-500 text-white hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/50 transition-transform duration-300 text-center cursor-pointer"
          >
            <h3 className="font-bold text-xl mb-2">📦 Asset Library</h3>
            <p>Upload logos, guidelines, and marketing collateral.</p>
          </Link>

          <Link
            to="/apply"
            className="p-6 rounded-2xl shadow-xl bg-gradient-to-br from-blue-400 to-indigo-500 text-white hover:scale-105 hover:shadow-2xl hover:shadow-indigo-500/50 transition-transform duration-300 text-center cursor-pointer"
          >
            <h3 className="font-bold text-xl mb-2">📝 Application Flow</h3>
            <p>Applicants can save drafts and track status.</p>
          </Link>

          <Link
            to="/admin"
            className="p-6 rounded-2xl shadow-xl bg-gradient-to-br from-green-400 to-teal-500 text-white hover:scale-105 hover:shadow-2xl hover:shadow-green-500/50 transition-transform duration-300 text-center cursor-pointer"
          >
            <h3 className="font-bold text-xl mb-2">⚙️ Admin Controls</h3>
            <p>Approve assets and review applications.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
