const { exec } = require('child_process')
const express = require('express')
const app = express()

// Command injection: user input flows into a shell.
app.get('/lookup', (req, res) => {
  exec('nslookup ' + req.query.domain, (e, out) => res.send(out))
})

module.exports = app
