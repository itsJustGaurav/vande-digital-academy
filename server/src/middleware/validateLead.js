import { z } from 'zod'

const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(/^[+\d\s()-]{10,20}$/).refine((value) => value.replace(/\D/g, '').length === 10),
  email: z.string().trim().email().max(254),
  course: z.string().trim().max(120).optional().default(''),
  profile: z.string().trim().min(2).max(100),
  message: z.string().trim().max(1200).optional().default(''),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(''),
})

export function parseLead(req, res, next) {
  const parsed = leadSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      message: 'Please check the details and try again.',
      errors: parsed.error.issues.map((issue) => ({ field: issue.path[0], message: issue.message })),
    })
  }
  if (parsed.data.website) return res.status(200).json({ message: 'Thanks. Your request has been received.' })
  req.leadData = parsed.data
  next()
}
