import { useState } from "react";
import { BASE_URL } from "../App";

export default function Register() {

    const [form, setForm] = useState({ username: '', password: '', email: '' });

    function handleChange(e) {
        setForm({ ...form, [e.target.id]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            // send off our form data to our register route (in our backend)
            const response = await fetch(BASE_URL + '/api/users/register', {
                method: 'POST',
                body: JSON.stringify(form),
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            const data = await response.json()
            console.log(data);
        } catch(e) {
            console.log(e)
        }
    }

    return (
        <div>
            <h1>Register</h1>

            <form onSubmit={handleSubmit}>

                <label htmlFor="username">Username:</label>
                <input
                    onChange={handleChange}
                    value={form.username}
                    id="username"
                    type="text"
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

                <label htmlFor="email">Email:</label>
                <input
                    onChange={handleChange}
                    value={form.email}
                    id="email"
                    type="email"
                    required
                />

                <button>Submit</button>
            </form>
        </div>
    )
}