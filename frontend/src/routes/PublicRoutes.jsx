import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'
function PublicRoutes({ children }) {
    const [isAuth, setisAuth] = useState(null)
    useEffect(() => {
        async function check() {
            try {
                const res = await axios.get("http://localhost:3000/api/auth/checkAuth",{ withCredentials: true })
                setisAuth(res.data.isAuth)
            } catch (error) {
                setisAuth(false)
            }
        }
        check()
    }, [])

    if (isAuth === null) {
        return <p>Loding...</p>
    }
    return isAuth ? <Navigate to="/" /> : children

}

export default PublicRoutes
