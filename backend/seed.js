const mongoose = require('mongoose')
require('dotenv').config()

mongoose.connect(process.env.MONGO_URI)

const Device = mongoose.model('Device', new mongoose.Schema({
  name: String,
  type: String,
  status: String,
  employee: String,
  lastLogin: String,
  location: String,
  alert: Boolean
}))

const data = [
  { name: 'Laptop - John', type: 'Laptop', status: 'Active', employee: 'John Smith', lastLogin: '2024-01-15 09:30', location: 'Office', alert: false },
  { name: 'Phone - Sarah', type: 'Mobile', status: 'Active', employee: 'Sarah Johnson', lastLogin: '2024-01-15 11:45', location: 'Remote', alert: false },
  { name: 'Tablet - Mike', type: 'Tablet', status: 'Inactive', employee: 'Mike Davis', lastLogin: '2024-01-10 03:20', location: 'Unknown', alert: true },
  { name: 'Laptop - Emily', type: 'Laptop', status: 'Active', employee: 'Emily Clark', lastLogin: '2024-01-15 08:00', location: 'Office', alert: false },
  { name: 'Phone - Robert', type: 'Mobile', status: 'Inactive', employee: 'Robert Wilson', lastLogin: '2024-01-12 02:15', location: 'Unknown', alert: true }
]

Device.insertMany(data)
  .then(() => {
    console.log('Data Added! ✅')
    mongoose.disconnect()
  })
  .catch(err => console.log(err))