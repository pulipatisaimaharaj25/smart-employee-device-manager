const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')

router.post('/login', (req, res) => {
  const { username, password } = req.body

  if (username === 'admin' && password === 'password') {
    const token = jwt.sign({ username }, 'secret123', { expiresIn: '1d' })
    return res.json({ token })
  }

  return res.status(401).json({ message: 'Invalid credentials!' })
})

module.exports = router