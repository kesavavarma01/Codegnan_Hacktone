import React from 'react'
import { useForm } from 'react-hook-form'
import { fakeApi } from '../utils/fakeApi'

export default function Contact() {
  const { register, handleSubmit, reset } = useForm()

  async function onSubmit(data) {
    await fakeApi.sendMessage({ id: Date.now().toString(), ...data, createdAt: Date.now() })
    alert('Message sent! (Demo)')
    reset()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6">
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 max-w-2xl w-full">
        
        {/* Contact Details */}
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-purple-700">📞 Contact Us</h2>
          <p className="mt-2 text-gray-600">We’d love to hear from you!  
            Reach out via the form or using the details below.
          </p>
          <div className="mt-4 space-y-1 text-sm text-gray-700">
            <p>📍 123, Rainbow Street, Hyderabad, India</p>
            <p>📧 support@example.com</p>
            <p>📱 +91 98765 43210</p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              {...register('name')}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 p-3 rounded-lg mt-1 focus:ring-2 focus:ring-purple-400 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              {...register('email')}
              type="email"
              placeholder="you@example.com"
              className="w-full border border-gray-300 p-3 rounded-lg mt-1 focus:ring-2 focus:ring-purple-400 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Your Message</label>
            <textarea
              {...register('message')}
              placeholder="Type your message here..."
              className="w-full border border-gray-300 p-3 rounded-lg mt-1 h-32 resize-none focus:ring-2 focus:ring-purple-400 outline-none transition"
              required
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition"
            >
              🚀 Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}