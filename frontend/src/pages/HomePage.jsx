import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
function HomePage() {
    const navigate = useNavigate()
    const [getData, setgetData] = useState([])
    
    useEffect(() => {
        async function getNotes() {
            const res = await axios.get("http://localhost:3000/api/notes/getNotes", { withCredentials: true })
            console.log(res.data)
            setgetData(res.data.notes)
        }
        getNotes()
    }, [])
    let content
    if (getData.length === 0) {
        content = <p>No notes</p>
    }
    else {
        content = getData.map((ele, idx) => (
            <div key={idx} className='bg-gray-800 border-2 border-solid border-gray-600 rounded-2xl w-[300px] p-4 gap-2 hover:shadow-lg hover:scale-99  shadow-amber-100 transition duration-200 '>
                <h3 className='text-amber-50 mb-1 text-2xl font-semibold'>{ele.title}</h3>
                <p className='text-amber-100
                text-sm '>{ele.description}</p>
            </div>

        )
        )
    }
    function sendto(e){
        e.preventDefault()
        navigate("/createnotes")
    }
    async function handelonClick(e){
        e.preventDefault()
        try {
        const res = await axios.post("http://localhost:3000/api/auth/logout",{},{withCredentials:true})
        toast.success("Loged out")
        
        } catch (error) {
            console.log(error)
            toast.error("Somthing went wrong")
        }  
    }
    return (
        <div className='h-screen overflow-auto bg-zinc-900'>
            
            <div className='bg-black flex m-2 justify-between'>
                <button className='bg-gray-600 rounded-2xl border-2 border-gray-200 p-2 text-xl text-amber-50'onClick={sendto}>Create new Note</button>
            <button className='bg-red-900  border-2 border-red-400 rounded-xl text-xl text-amber-50 p-2' onClick={handelonClick}>Logout</button>
            </div>
            <div className='flex flex-wrap gap-1'>{content}</div>
            
        </div>
    )
}

export default HomePage
