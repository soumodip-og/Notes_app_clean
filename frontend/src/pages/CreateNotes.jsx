import axios from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'

function CreateNotes() {
    const [createNotes, setCreateNotes] = useState({
        title: "",
        description: ""
    })

    function handelOnChange(e) {
        const { name, value } = e.target
        setCreateNotes({
            ...createNotes,
            [name]: value
        })
    }

    async function handelOnSubmit(e) {
        e.preventDefault() // ✅ important
        try {
            await axios.post(
                "http://localhost:3000/api/notes/create",
                createNotes,
                { withCredentials: true }
            )
            toast.success("Notes created ")
            setCreateNotes({ title: "", description: "" }) // reset form
        } catch (error) {
            toast.error("Something went wrong ")
            console.log(error)
        }
    }

    return (
        <div className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-black min-h-screen flex items-center justify-center px-4">

            <form
                onSubmit={handelOnSubmit}
                className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl p-6 space-y-5"
            >

                {/* Title */}
                <h2 className="text-2xl font-semibold text-white text-center">
                    Create New Note 
                </h2>

                {/* Input Title */}
                <input
                    type="text"
                    name="title"
                    placeholder="Enter Title"
                    value={createNotes.title}
                    onChange={handelOnChange}
                    className="w-full p-3 rounded-xl bg-zinc-800 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                />

                {/* Textarea */}
                <textarea
                    name="description"
                    placeholder="Enter Description"
                    rows="4"
                    value={createNotes.description}
                    onChange={handelOnChange}
                    className="w-full p-3 rounded-xl bg-zinc-800 text-white border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition resize-none"
                />

                {/* Button */}
                <button
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-xl transition duration-300 shadow-lg"
                >
                    Create Note 
                </button>

            </form>
        </div>
    )
}

export default CreateNotes