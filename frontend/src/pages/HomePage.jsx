import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

function HomePage() {
    const navigate = useNavigate()
    const [getData, setgetData] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function getNotes() {
            try {
                const res = await axios.get(
                    "http://localhost:3000/api/notes/getNotes",
                    { withCredentials: true }
                )
                console.log(res.data)
                setgetData(res.data.notes)
            } catch (error) {
                console.log(error)
            }
            setLoading(false)
        }
        getNotes()
    }, [])

    async function delOnclick(title) {
        try {
            await axios.post(
                "http://localhost:3000/api/notes/delete",
                { title },
                { withCredentials: true }
            )

            toast.success("Deleted")

            // 🔥 simple way (your style) → reload data again
            const res = await axios.get(
                "http://localhost:3000/api/notes/getNotes",
                { withCredentials: true }
            )
            setgetData(res.data.notes)

        } catch (error) {
            console.log(error)
            toast.error("Error")
        }
    }

    let content

    if (loading) {
        content = <p className='text-white'>Loading...</p>
    }
    else if (getData.length === 0) {
        content = <p className='text-white'>No notes</p>
    }
    else {
        content = getData.map((ele, idx) => (
            <div key={idx} className='bg-gray-800 border-2 border-gray-600 rounded-2xl w-[300px] p-4 hover:shadow-lg transition duration-200'>
                <h3 className='text-amber-50 mb-1 text-2xl font-semibold'>{ele.title}</h3>
                <p className='text-amber-100 text-sm'>{ele.description}</p>
                
                <button
                    className='text-amber-50'
                    onClick={() => delOnclick(ele.title)}
                >
                    delete
                </button>
            </div>
        ))
    }

    function sendto(e) {
        e.preventDefault()
        navigate("/createnotes")
    }

    async function handelonClick(e) {
        e.preventDefault()
        try {
            await axios.post(
                "http://localhost:3000/api/auth/logout",
                {},
                { withCredentials: true }
            )
            toast.success("Logged out")
        } catch (error) {
            console.log(error)
            toast.error("Something went wrong")
        }
    }

    return (
        <div className='h-screen overflow-auto bg-zinc-900'>
            
            <div className='bg-black flex m-2 justify-between'>
                <button
                    className='bg-gray-600 rounded-2xl border-2 border-gray-200 p-2 text-xl text-amber-50'
                    onClick={sendto}
                >
                    Create new Note
                </button>

                <button
                    className='bg-red-900 border-2 border-red-400 rounded-xl text-xl text-amber-50 p-2'
                    onClick={handelonClick}
                >
                    Logout
                </button>
            </div>

            <div className='flex flex-wrap gap-2 p-2'>
                {content}
            </div>
        </div>
    )
}

export default HomePage