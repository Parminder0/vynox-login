// src/components/LoginPage.jsx
import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

export default function LoginPage() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async e => {
    e.preventDefault()
    try {
      await signInWithEmailAndPassword(auth, email, password)
      alert('Login successful!')
    } catch (err) {
      console.error(err)
      alert(err.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-darkblue">
      {/* NAVBAR */}
      <header className="bg-black">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* logo from public/ */}
          <img src="/logo.png" alt="Vynox Auto Detailing" className="h-10 w-auto" />

          {/* links */}
          <nav className="flex items-center space-x-8 text-gold text-sm font-medium">
            <a href="#" className="hover:underline">Log-In</a>
            <a href="#" className="hover:underline">Gift Cards</a>
            <a href="#" className="hover:underline">Services</a>
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Contact</a>
            <span>+1-587-438-7822</span>
          </nav>

          {/* Book Now */}
          <a
            href="#"
            className="bg-gradient-to-r from-gold to-[#FF5E62]
                       text-white font-semibold px-4 py-2 rounded shadow"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* LOGIN FORM */}
      <main className="flex-grow flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <h1 className="text-center text-4xl font-bold text-gold mb-8">
            Log In to your Account
          </h1>
          <form
            onSubmit={handleLogin}
            className="bg-black border border-gold
                       p-8 rounded-lg shadow-lg space-y-4"
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded-md text-black placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full p-3 rounded-md text-black placeholder-gray-500
                         focus:outline-none focus:ring-2 focus:ring-gold"
            />
            <a
              href="#"
              className="block text-sm text-gold hover:underline text-left"
            >
              Forgot your password?
            </a>
            <button
              type="submit"
              className="w-full bg-gold hover:bg-yellow-600
                         text-black font-semibold py-3 rounded transition"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
