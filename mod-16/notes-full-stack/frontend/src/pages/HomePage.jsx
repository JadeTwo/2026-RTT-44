import { useEffect } from "react"

export default function HomePage() {

    useEffect(() => {
        
        fetch('http://localhost:3000/api/notes', {
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem("token")
            }
        })
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err))
    }, []);

    return (
        <div>
            HomePage
        </div>
    )
}