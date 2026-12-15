import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import apiRouter from './routes/api.js'

const app = express()
const port = Number(process.env.PORT || 5001)
const dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(dirname, '../..')

app.disable('x-powered-by')
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'data:', 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'https://academy.vandedigital.com'],
      connectSrc: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"],
    },
  },
}))
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || (process.env.NODE_ENV === 'production' ? false : true) }))
app.use(express.json({ limit: '20kb' }))
app.use('/api/leads', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-7', legacyHeaders: false }))
app.use('/api', apiRouter)

if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(projectRoot, 'client', 'dist')
  app.use(express.static(clientDist))
  app.get('*', (_req, res, next) => {
    res.status(404).sendFile(path.join(clientDist, '404.html'), (error) => {
      if (error) next(error)
    })
  })
}

app.use((error, _req, res, _next) => {
  console.error('API error:', error.message)
  res.status(500).json({ message: 'Something went wrong. Please try again or contact the academy.' })
})

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.info('MongoDB connected'))
    .catch((error) => console.error('MongoDB connection failed:', error.message))
} else {
  console.warn('MONGODB_URI is not set. Forms will be unavailable until a database is configured.')
}

app.listen(port, () => console.info(`Vande Academy API listening on ${port}`))
