const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dns = require('dns')
require('dotenv').config()

dns.setServers(['8.8.8.8', '8.8.4.4'])

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  family: 4
})
  .then(() => console.log('MongoDB Connected! ✅'))
  .catch(err => console.log('Error:', err))

const deviceRoutes = require('./routes/devices')
const authRoutes = require('./routes/auth')

app.use('/api/devices', deviceRoutes)
app.use('/api/auth', authRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Backend Working! 🎉' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))