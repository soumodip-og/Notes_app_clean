import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import {  useNavigate } from 'react-router-dom'

function LoginPage() {
    const navigate = useNavigate()
    const [isUser, setisUser] = useState({
        email: "",
        password: ""
    })

    function handelOnChange(e) {
        const { name, value } = e.target
        setisUser({
            ...isUser,
            [name]: value
        })
    }
    async function handelOnSubmit(e) {
        try {
            e.preventDefault()
            const res = await axios.post("http://localhost:3000/api/auth/login",isUser,{withCredentials:true})
            toast.success("User Logged in")
            navigate("/")
            
        } catch (error) {
            toast.error("Somthing went wrong")
            console.log(error)
        }
    }
    return (
        <div className='w-1/2 bg-gray-800 h-screen flex flex-col justify-center items-center'>
             <div className='flex flex-col w-1/2'>
            <form className='flex flex-col gap-2'onSubmit={handelOnSubmit}>
                <h3  className='text-xl text-amber-50'>Email</h3>
                <input className='text-gray-900 bg-zinc-100 rounded p-1'
                type="email"
                    name='email'
                    placeholder='jhondoe@example.com'
                    value={isUser.email}
                    onChange={handelOnChange} />
                    <h3  className='text-xl text-amber-50'>Password</h3>
                <input className='text-gray-900 bg-zinc-100 rounded p-1'
                type="password"
                    name='password'
                    placeholder='Password'
                    value={isUser.password}
                    onChange={handelOnChange} />
                <button className='bg-red-500 rounded-2xl'>Submit</button>
            </form>
        </div>
        </div>
       
    )
}

export default LoginPage
