import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { calculateWQI, predictWQI, getDataKualitasAir, getOLAPData } from './controllers/waterQualityController.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'BPKIL WaterInsight API is running' })
})

// Calculate WQI from parameters
app.post('/api/calculate-wqi', calculateWQI)

// Predict WQI for future years
app.post('/api/predict', predictWQI)

// Get water quality data
app.get('/api/data', getDataKualitasAir)

// OLAP Analytics
app.get('/api/analytics', getOLAPData)

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})

