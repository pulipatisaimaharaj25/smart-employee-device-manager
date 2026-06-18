const express = require('express')
const router = express.Router()
const Device = require('../models/Device')

router.get('/', async (req, res) => {
  try {
    const devices = await Device.find()
    res.json(devices)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const device = new Device(req.body)
    const saved = await device.save()
    res.json(saved)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Device.findByIdAndDelete(req.params.id)
    res.json({ message: 'Device Deleted! ✅' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router