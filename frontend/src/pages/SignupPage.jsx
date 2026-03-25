import axios from 'axios'
import React, { useState } from 'react'
import toast from "react-hot-toast"
import { NavLink } from "react-router-dom"
function SignupPage() {

  const [FormData, setFormData] = useState({
    username: "",
    email: '',
    password: ""
  })

  function handleChange(e) {
    const { name, value } = e.target
    setFormData({
      ...FormData,
      [name]: value
    })
  }

  async function handeSubmit(e) {
    e.preventDefault()
    try {
      const res = await axios.post(
        'http://localhost:3000/api/auth/signup',
        FormData,
        { withCredentials: true }
      )
      toast.success("Account Created")
      console.log(res)
    } catch (error) {
      toast.error("Something went wrong")
      console.log(error)
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-900">

      {/* LEFT SIDE (Signup Form) */}
      <div className="flex w-full md:w-1/2 items-center justify-center px-6">

        <div className="w-full max-w-md">

          <h1 className="text-3xl font-bold text-white mb-8">
            Create Account
          </h1>

          <form className="flex flex-col gap-5" onSubmit={handeSubmit}>

            {/* Username */}
            <div>
              <label className="text-sm text-gray-400">Username</label>
              <input
                type="text"
                name="username"
                value={FormData.username}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full mt-1 bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm text-gray-400">Email</label>
              <input
                type="email"
                name="email"
                value={FormData.email}
                onChange={handleChange}
                placeholder="johndoe@example.com"
                className="w-full mt-1 bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-gray-400">Password</label>
              <input
                type="password"
                name="password"
                value={FormData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full mt-1 bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Sign Up
            </button>
          </form>

          <p className="text-gray-500 text-sm mt-6">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className={({ isActive }) =>
                isActive
                  ? "text-red-500 font-semibold underline"
                  : "text-red-400 hover:underline"
              }
            >
              Login
            </NavLink>
          </p>

        </div>
      </div>

      {/* RIGHT SIDE (Skeleton) */}
      <div className="hidden md:flex w-1/2 bg-gray-800 items-center justify-center">
        <div className="w-[70%] space-y-4 animate-pulse">

          <div className="h-8 bg-gray-700 rounded w-3/4"></div>
          <div className="h-4 bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-700 rounded w-5/6"></div>

          <div className="mt-6 space-y-3">
            <div className="h-10 bg-gray-700 rounded"></div>
            <div className="h-10 bg-gray-700 rounded"></div>
            <div className="h-10 bg-gray-700 rounded"></div>
          </div>

          <div className="h-40 bg-gray-700 rounded mt-6"></div>
        </div>
      </div>

    </div>
  )
}

export default SignupPage