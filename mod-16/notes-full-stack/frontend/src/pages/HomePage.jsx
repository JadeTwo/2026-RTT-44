import { useEffect, useRef, useState } from "react"

import { BASE_URL } from "../App";

export default function HomePage() {

    const [notes, setNotes] = useState([])

    // uncontrolled form approach (using refs)
    const titleRef = useRef();
    const contentRef = useRef()

    async function getNotes() {
        try {
            const response = await fetch(BASE_URL + '/api/notes', {
                headers: {
                    Authorization: 'Bearer ' + localStorage.getItem("token")
                }
            })

            const data = await response.json()
            
            // check if response was unsuccessful (failed)
            if (!response.ok) {
                // once we throw this error we go directly to the catch 
                throw new Error(data)
            }

            // take our notes data and store it in our state 
            setNotes(data);
        } catch (e) {
            console.log(e);
        }
    }

    useEffect(() => {
        getNotes();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        try {

            const note = {
                title: titleRef.current.value,
                content: contentRef.current.value
            }

            const response = await fetch(BASE_URL + '/api/notes', {
                method: 'POST',
                body: JSON.stringify(note),
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem("token")
                }
            })

            const data = await response.json()

            // add our new note to our state
            setNotes([data, ...notes])

        } catch (e) {
            console.log(e)
        }

    }

    return (
        <div>
            <h1>HomePage</h1>
            {/* creating new notes */}
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Title</label>
                <input type="text" id="title" ref={titleRef} />
                <label htmlFor="content">Content</label>
                <input type="text" id="content" ref={contentRef} />
                <button>Submit</button>
            </form>
            {/* render our list of notes */}
            {notes.map(note => 
                <div key={note._id} className="note">
                    <div>{note.title}</div>
                    <div>{note.content}</div>
                    <div>{new Date(note.createdAt).toLocaleDateString() + " " +  new Date(note.createdAt).toLocaleTimeString()}</div>
                </div>
            )}
        </div>
    )
}