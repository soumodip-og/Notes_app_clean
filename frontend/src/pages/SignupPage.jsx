import axios from 'axios'
import e from 'cors'
import React, { useState } from 'react'
import toast from "react-hot-toast"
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
      toast.error("Somthing went wrong")
      console.log(error)
    }
    
  }

  return (
    <div className='w-1/2 bg-gray-800 h-screen flex flex-col justify-center items-center'>
      <div className='flex flex-col w-1/2 '>
        <form className='flex flex-col gap-2'
          onSubmit={handeSubmit}>

          <h3 className='text-xl text-amber-50'>User Name</h3>

          <input type="username"
            placeholder='Jhon Doe'
            name='username'
            className='text-gray-900 bg-zinc-100 rounded p-1'
            value={FormData.username}
            onChange={handleChange}

          />

          <h3 className='text-xl text-amber-50'>Email</h3>

          <input type="email"
          name='email' placeholder='eg.JhonDoe@example.com'
            className='text-gray-900 bg-zinc-100 rounded p-1'
            value={FormData.email}
            onChange={handleChange} />

          <h3 className='text-xl text-amber-50'>password</h3>
          <input type="password"
          name='password' placeholder='Password'
            className='text-gray-900 bg-zinc-100 rounded p-1'
            value={FormData.password}
            onChange={handleChange}
          />
          <button className='bg-red-600 rounded active:scale-95 text-red-50 px-1.5 py-1'
          >Submit</button>
        </form>

      </div>

    </div>
  )
}

export default SignupPage
