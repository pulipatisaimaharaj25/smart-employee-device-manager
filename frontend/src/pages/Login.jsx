import { useState } from "react"
import axios from "axios"

function Login({ onLogin }) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password
      })
      localStorage.setItem("token", res.data.token)
      onLogin()
    } catch (err) {
      setError("Invalid username or password!")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">

        <h1 className="text-3xl font-bold text-blue-700 text-center mb-2">
          🖥️ Device Manager
        </h1>
        <p className="text-gray-500 text-center mb-8">Admin Login</p>

        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm">
            ⚠️ {error}
          </div>
        )}

        <div className="mb-4">
          <label className="text-gray-700 font-medium mb-1 block">Username</label>
          <input
            type="text"
            placeholder="Enter username"
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="text-gray-700 font-medium mb-1 block">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            className="w-full border border-gray-300 rounded-xl px-4 py-3"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-700 text-white py-3 rounded-xl font-medium hover:bg-blue-800 transition-all"
        >
          {loading ? "Logging in..." : "Login →"}
        </button>

        <p className="text-center text-gray-400 text-sm mt-6">
          Username: admin | Password: password
        </p>

      </div>
    </div>
  )
}

export default Login