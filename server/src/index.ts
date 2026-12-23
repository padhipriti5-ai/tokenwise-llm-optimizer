import workloadRoutes from './routes/workloadRoutes.js'
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { testDatabaseConnection, pool } from './db.js'
import intakeRoutes from './routes/intakeRoutes.js'
dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 5000

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
}))

app.use(express.json())
app.use('/api/workloads', workloadRoutes)
app.use('/api/intake', intakeRoutes)
app.get('/', (_req, res) => {
    res.json({
        message: 'TokenWise API is running',
        status: 'success',
    })
})

app.get('/api/health', async (_req, res) => {
    try {
        const database = await testDatabaseConnection()

        res.json({
            status: 'healthy',
            service: 'TokenWise Backend',
            database: 'connected',
            time: database.now,
        })
    } catch (error) {
        console.error('Database connection failed:', error)

        res.status(500).json({
            status: 'error',
            database: 'disconnected',
        })
    }
})

app.listen(PORT, () => {
    console.log(`TokenWise API running on port ${PORT}`)
})

process.on('SIGTERM', async () => {
    await pool.end()
    process.exit(0)
})
