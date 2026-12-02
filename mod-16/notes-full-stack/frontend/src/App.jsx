import { useEffect, useState } from "react"

import { Route, Routes, Navigate } from "react-router"

import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import NavBar from "./components/NavBar"


export default function App() {

  const [user, setUser] = useState({});

  const token = localStorage.getItem("token")

  async function checkLoggedInUser() {
    try {
      const response = await fetch('http://localhost:3000/api/users', {
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem("token")
        }
      })

      const data = await response.json()

      // check the response to see if the token was invalid
      if (!response.ok) {
        throw new Error(data)
      }

      // if the token valid then save the user data
      console.log(data);
      setUser(data)
      
    } catch (err) {
      // if we get an error, then token is invalid
      // remove the token and log the user out
      logout();
      console.log(err);
    }
  }

  useEffect(() => {

    // check for a token and use it to get initial user data 
    // also to check if it is still valid (not expired)
    if (token) {
      checkLoggedInUser();
    }

  }, [])

  function logout() {
    // reset the state and remove the token
    setUser({})
    localStorage.removeItem("token")
  }

  // if there is a username, it means they're logged in
  const isLoggedIn = user.username || token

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