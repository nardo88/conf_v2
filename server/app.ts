import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT
const app = express()

app.get('/api/v1/get-health', (_req, res) => {
  res.json('On work')
})

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
