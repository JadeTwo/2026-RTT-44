import { useEffect, useState } from "react"

import { Route, Routes } from "react-router"

import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import NavBar from "./components/NavBar"



export default function App() {

  const [user, setUser] = useState({});

  useEffect(() => {

    fetch('http://localhost:3000/test')
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.log(err))

  }, [])

  // if there is a username, it means they're logged in
  const isLoggedIn = user.username;

  return (
    <div>
      <NavBar user={user} />
      <Routes>
        {isLoggedIn && <Route path="/" element={<HomePage />} />}
        {!isLoggedIn &&
          <>
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
          </>
        }
      </Routes>
    </div>
  )
}