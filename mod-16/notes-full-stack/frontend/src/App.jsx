import { useEffect } from "react"

// bring in our environment variable
export const BASE_URL = import.meta.env.VITE_BASE_URL

export default function App() {

  async function getData() {
    try {
      const response = await fetch(BASE_URL)
      const data = await response.json();
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getData();
  }, [])

  return (
    <div>
      Hello World!
    </div>
  )
}