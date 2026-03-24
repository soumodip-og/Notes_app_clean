import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

function CreateNotes() {
    const [CreateNotes, setCreateNotes] = useState({
        title: "",
        description: ""
    })
    function handelOnChange(e) {
        const { name, value } = e.target
        setCreateNotes(
            {
                ...CreateNotes,
                [name]: value
            }
        )
    }
    async function handelOnSubmit() {
        try {
            const res = await axios.post("http://localhost:3000/api/notes/create", CreateNotes, {
                withCredentials: true
            })
            toast.success("notes created")
        } catch (error) {
            toast.error("somthing went wrong")
            console.log(error)
        }

    }
    return (
        <form onSubmit={handelOnSubmit} >
             <div>
            <input type="text" name='title' placeholder='Enter Title '
             className='text-amber-50 border-amber-50'
             value={CreateNotes.title}
             onChange={handelOnChange}
            />
            <textarea name="description" placeholder='Enter Description'
            className='text-gray-400 border-amber-50'
            value={CreateNotes.description}
            onChange={handelOnChange}
            />
            <button className='bg-red-600 rounded'>Create Notes</button>
        </div>
        </form>
       
    )
}

export default CreateNotes
