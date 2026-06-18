const mongoose = require('mongoose')

const deviceSchema = new mongoose.Schema({
  name: String,
  type: String,
  status: String,
  employee: String,
  lastLogin: String,
  location: String,
  alert: Boolean
})

module.exports = mongoose.model('Device', deviceSchema)