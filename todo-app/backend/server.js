require('dotenv').config()
const app = require('./src/app')
const { connectDB } = require('./src/config/db')

const PORT = Number(process.env.PORT ?? 8000)
const MONGODB_URI = process.env.MONGODB_URI ?? 'mongodb://localhost:27017/todos'

connectDB(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB')
    app.listen(PORT, () => {
      console.log(`Todo API listening on http://localhost:${PORT}`)
    })
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message)
    process.exit(1)
  })
