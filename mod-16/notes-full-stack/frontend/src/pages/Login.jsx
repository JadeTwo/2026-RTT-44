import { useState } from "react";
import { useNavigate } from "react-router";
import { BASE_URL } from "../App";

export default function Login({ setUser }) {

    const [form, setForm] = useState({ password: '', email: '' });

    const navigate = useNavigate();

    function handleChange(e) {
        setForm({ ...form, [e.target.id]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            // send off our form data to our register route (in our backend)
            const response = await fetch(BASE_URL + '/api/users/login', {
                method: 'POST',
                body: JSON.stringify(form),
                headers: {
                    'Content-Type': 'application/json'
                }
            })

            const { token, user } = await response.json()

            // store our token in localStorage 
            localStorage.setItem("token", token)

            // store the user info in our state
            setUser(user)

            // navigate the user to the home page
            navigate("/")

        } catch(e) {
            console.log(e)
        }
    }

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>


                <label htmlFor="email">Email:</label>
                <input
                    onChange={handleChange}
                    value={form.email}
                    id="email"
                    type="email"
                    required
                />

                <label htmlFor="password">Password:</label>
                <input
                    onChange={handleChange}
                    value={form.password}
                    id="password"
                    type="password"
                    required
                />


                <button>Submit</button>
            </form>
        </div>
    )
}