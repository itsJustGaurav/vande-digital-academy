import { Router } from 'express'
import mongoose from 'mongoose'
import Lead from '../models/Lead.js'
import { courses } from '../data/courses.js'
import { parseLead } from '../middleware/validateLead.js'

const router = Router()

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})

router.get('/courses', (_req, res) => res.json({ courses }))

router.post('/leads/workshop', parseLead, saveLead('workshop'))
router.post('/leads/enquiry', parseLead, saveLead('enquiry'))

function saveLead(type) {
  return async (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ message: 'Registration is temporarily unavailable. Please call +91 79766 53204 or email contact@vandedigital.com.' })
    }
    try {
      const lead = await Lead.create({ ...req.leadData, type })
      res.status(201).json({ message: 'Thank you. An academy advisor will contact you shortly.', id: lead.id })
    } catch (error) {
      next(error)
    }
  }
}

export default router
