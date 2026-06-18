import { useState, useEffect } from "react"
import axios from "axios"
import DeviceCard from "../components/DeviceCard"

function Dashboard({ onLogout }) {
  const [devices, setDevices] = useState([])
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDevices()
  }, [])

  const fetchDevices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/devices")
      setDevices(res.data)
      setLoading(false)
    } catch (err) {
      console.log(err)
      setLoading(false)
    }
  }

  const filtered = devices.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.employee.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === "All" ? true : filter === "Alerts" ? d.alert : d.status === filter
    return matchSearch && matchFilter
  })

  const totalDevices = devices.length
  const activeDevices = devices.filter(d => d.status === "Active").length
  const alertDevices = devices.filter(d => d.alert).length

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-blue-700 text-white px-8 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">🖥️ Smart Device Manager</h1>
          <p className="text-blue-200">Manage all employee devices</p>
        </div>
        <button
          onClick={onLogout}
          className="bg-white text-blue-700 px-4 py-2 rounded-xl font-medium hover:bg-blue-50"
        >
          Logout →
        </button>
      </div>

      <div className="px-8 py-6">

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow text-center">
            <p className="text-3xl font-bold text-blue-600">{totalDevices}</p>
            <p className="text-gray-600">Total Devices</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow text-center">
            <p className="text-3xl font-bold text-green-600">{activeDevices}</p>
            <p className="text-gray-600">Active Devices</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow text-center">
            <p className="text-3xl font-bold text-red-600">{alertDevices}</p>
            <p className="text-gray-600">AI Alerts</p>
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search device or employee..."
          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 mb-4 shadow-sm"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-6">
          {["All", "Active", "Inactive", "Alerts"].map(btn => (
            <button
              key={btn}
              onClick={() => setFilter(btn)}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                filter === btn
                  ? "bg-blue-700 text-white shadow"
                  : "bg-white text-gray-600 border border-gray-300 hover:bg-blue-50"
              }`}
            >
              {btn === "All" && "🔵 All"}
              {btn === "Active" && "🟢 Active"}
              {btn === "Inactive" && "🔴 Inactive"}
              {btn === "Alerts" && "⚠️ Alerts"}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 text-lg mt-10">Loading devices... ⏳</p>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <p className="text-center text-gray-500 text-lg mt-10">No devices found! 🔍</p>
        )}

        {/* Device Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(device => (
            <DeviceCard key={device._id} device={device} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default Dashboard