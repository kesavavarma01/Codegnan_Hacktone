import React from 'react';

export default function About() {
  return (
    <div className="bg-gradient-to-b from-pink-50 via-purple-50 to-orange-50 min-h-screen py-10 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
          About the Platform
        </h2>
        
        <p className="mt-4 text-gray-700 leading-relaxed">
          Welcome to <strong>Brand Portal</strong>, your one-stop platform for managing 
          brand assets, partner applications, and administrative workflows.  
          Originally built as a hackathon project, this system demonstrates a 
          vibrant UI/UX with fully simulated functionality for presentation and prototyping.
        </p>

        {/* Vision Section */}
        <section className="mt-8">
          <h3 className="text-2xl font-bold text-purple-600">Our Vision</h3>
          <p className="mt-2 text-gray-600">
            To empower businesses and partners with a centralized, easy-to-use branding 
            platform that ensures consistency, speed, and collaboration.
          </p>
        </section>

        {/* Mission Section */}
        <section className="mt-8">
          <h3 className="text-2xl font-bold text-pink-600">Our Mission</h3>
          <p className="mt-2 text-gray-600">
            We aim to simplify branding and application workflows by combining all 
            essential tools into one accessible interface — without sacrificing design or usability.
          </p>
        </section>

        {/* Features Section */}
        <section className="mt-8">
          <h3 className="text-2xl font-bold text-orange-600">Key Features</h3>
          <ul className="list-disc ml-6 mt-3 space-y-2 text-gray-700">
            <li>🎯 <strong>Centralized brand assets</strong> for quick and consistent access</li>
            <li>📝 <strong>Self-serve partner applications</strong> to reduce manual processing</li>
            <li>📊 <strong>Admin approvals & analytics</strong> for better decision-making</li>
            <li>⚡ <strong>Fast and responsive UI</strong> built with modern technologies</li>
            <li>🌐 <strong>Accessible from anywhere</strong> with cloud-based architecture</li>
          </ul>
        </section>

        {/* Call to Action */}
        <div className="mt-10 text-center">
          <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-semibold rounded-full shadow-md hover:scale-105 transition">
            Get Started Today
          </button>
        </div>
      </div>
    </div>
  );
}
