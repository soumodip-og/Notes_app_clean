import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

function PrivetRoutes({ children }) {
  const [isAuth, setisAuth] = useState(null)
  useEffect(() => {
    async function check() {
      try {
        const res = await axios.get("http://localhost:3000/api/auth/checkAuth",{ withCredentials: true })
        setisAuth(res.data.isAuth)
        console.log(res.data.isAuth)
      } catch (error) {
        setisAuth(false)
      }
    }

    check()
  }, [])

  if (isAuth === null) {
    return <p className='text-2xl text-amber-50'>loding...</p>
  }else{
    return isAuth ? children : <Navigate to="/login" />
  }
  
}

export default PrivetRoutes
