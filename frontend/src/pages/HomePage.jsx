import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
function HomePage() {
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
            <div key={idx} className='bg-gray-600 border rounded flex flex-wrap w-100 gap- '>
                <h3 className='text-amber-50'>{ele.title}</h3>
                <p className='text-amber-100'>{ele.description}</p>
            </div>

        )
        )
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
        <div>
            {content}
            <button className='bg-red-600 rounded mt-1 text-2xl text-amber-50' onClick={handelonClick}>Logout</button>
        </div>
    )
}

export default HomePage
