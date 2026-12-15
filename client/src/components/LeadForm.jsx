import { useState } from 'react'
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'
import { courses } from '../data/siteData.js'
import { submitLead } from '../services/api.js'

const profiles = ['College student', 'Beginner / fresher', 'Working professional', 'Aspiring freelancer', 'Business owner', 'Other']

export default function LeadForm({ type = 'workshop', compact = false, defaultCourse = '' }) {
  const [values, setValues] = useState({ name: '', phone: '', email: '', course: defaultCourse, profile: '', message: '', website: '', consent: false })
  const [state, setState] = useState({ status: 'idle', message: '' })
  const workshop = type === 'workshop'
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))

  async function handleSubmit(event) {
    event.preventDefault()
    if (values.website) return
    setState({ status: 'loading', message: '' })
    try {
      const result = await submitLead(type, values)
      setState({ status: 'success', message: result.message })
      setValues({ name: '', phone: '', email: '', course: defaultCourse, profile: '', message: '', website: '', consent: false })
    } catch (error) {
      setState({ status: 'error', message: error.message })
    }
  }

  if (state.status === 'success') return <div className="form-success" role="status"><CheckCircle2 size={28} /><h3>Thank you — we’ve got your request.</h3><p>{state.message}</p><button type="button" className="text-link" onClick={() => setState({ status: 'idle', message: '' })}>Send another request <ArrowRight size={15} /></button></div>

  return <form className={`lead-form${compact ? ' compact' : ''}`} onSubmit={handleSubmit} noValidate={false}>
    <div className="honeypot" aria-hidden="true"><label htmlFor={`website-${type}`}>Website</label><input id={`website-${type}`} name="website" value={values.website} onChange={update} tabIndex={-1} autoComplete="off" /></div>
    <div className="form-grid">
      <label className="field"><span>Full name</span><input name="name" value={values.name} onChange={update} autoComplete="name" placeholder="Your name" minLength="2" maxLength="100" required /></label>
      <label className="field"><span>Mobile number</span><input name="phone" value={values.phone} onChange={update} autoComplete="tel" inputMode="tel" placeholder="10-digit mobile number" pattern="[+0-9()\s-]{10,20}" minLength="10" maxLength="20" required /></label>
      <label className="field"><span>Email address</span><input name="email" value={values.email} onChange={update} autoComplete="email" type="email" placeholder="you@example.com" maxLength="254" required /></label>
      <label className="field"><span>{workshop ? 'Course you are curious about' : 'Interested course'}</span><select name="course" value={values.course} onChange={update}><option value="">Not sure yet</option>{courses.map((course) => <option key={course.slug} value={course.title}>{course.title}</option>)}</select></label>
      <label className="field field-full"><span>Current profile</span><select name="profile" value={values.profile} onChange={update} required><option value="">Choose an option</option>{profiles.map((profile) => <option key={profile}>{profile}</option>)}</select></label>
      {!workshop && <label className="field field-full"><span>What would you like to know? <small>Optional</small></span><textarea name="message" value={values.message} onChange={update} rows="4" maxLength="1200" placeholder="Tell us a little about what you are looking for." /></label>}
    </div>
    <label className="consent-check"><input type="checkbox" name="consent" checked={values.consent} onChange={update} required /><span>I agree to be contacted by Vande Digital Academy about my enquiry.</span></label>
    {state.status === 'error' && <p className="form-error" role="alert">{state.message}</p>}
    <button className="button button-gold form-submit" type="submit" disabled={state.status === 'loading'}>{state.status === 'loading' ? <>Sending <LoaderCircle className="spin" size={17} /></> : <>{workshop ? 'Reserve my workshop seat' : 'Send my enquiry'} <ArrowRight size={17} /></>}</button>
    <p className="form-note">Your details are used only to respond to this request.</p>
  </form>
}
