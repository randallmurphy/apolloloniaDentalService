require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const logger = require('morgan')

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(logger('dev'))

app.get('/', (req, res) => {
  res.send('Hello, Welcome to Docker Daemon!')
})

// connect DB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB connected')
  app.listen(port, () => {
    console.log(`Server running on port ${port}`)
  })
})
.catch(err => console.error('DB Connection Error:', err))
