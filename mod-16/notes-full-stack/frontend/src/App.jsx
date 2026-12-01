import { useEffect, useState } from "react"

import { Route, Routes, Navigate } from "react-router"

import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import NavBar from "./components/NavBar"


export default function App() {

  const [user, setUser] = useState({});

  useEffect(() => {

    // check for a token and use it to get initial user data


  }, [])

  function logout() {
    // reset the state and remove the token
    setUser({})
    localStorage.removeItem("token")
  }

  // if there is a username, it means they're logged in
  const isLoggedIn = user.username || localStorage.getItem("token")

  return (
    <div>
      <NavBar user={user} isLoggedIn={isLoggedIn} logout={logout} />
      <Routes>
        {isLoggedIn ? 
          <>
            <Route path="/" element={<HomePage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        :
          <>
            <Route path="/login" element={<Login setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        }

      </Routes>
    </div>
  )
}