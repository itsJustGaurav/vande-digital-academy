import mongoose from 'mongoose'

const leadSchema = new mongoose.Schema({
  type: { type: String, enum: ['workshop', 'enquiry'], required: true, index: true },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  course: { type: String, trim: true, maxlength: 120 },
  profile: { type: String, trim: true, maxlength: 100 },
  message: { type: String, trim: true, maxlength: 1200 },
  consent: { type: Boolean, default: false },
}, { timestamps: true, strict: true })

export default mongoose.model('Lead', leadSchema)
