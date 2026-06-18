function DeviceCard({ device }) {
  return (
    <div className={`bg-white rounded-xl shadow-md p-5 border-l-4 ${device.alert ? 'border-red-500' : 'border-green-500'}`}>
      
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold text-gray-800">{device.name}</h2>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${device.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {device.status}
        </span>
      </div>

      <p className="text-gray-600">👤 {device.employee}</p>
      <p className="text-gray-600">📱 {device.type}</p>
      <p className="text-gray-600">📍 {device.location}</p>
      <p className="text-gray-600">🕐 {device.lastLogin}</p>

      {device.alert && (
        <div className="mt-3 bg-red-100 text-red-700 px-3 py-2 rounded-lg text-sm font-medium">
          ⚠️ AI Alert: Unusual Login Detected!
        </div>
      )}

    </div>
  )
}

export default DeviceCard