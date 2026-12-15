import { ArrowRight, Clock3, Mail, MapPin, Phone, Navigation } from 'lucide-react'
import { Link } from 'react-router-dom'
import LeadForm from '../components/LeadForm.jsx'
import PageMeta from '../components/PageMeta.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { contact } from '../data/siteData.js'

export default function Contact() {
  return <>
    <PageMeta title="Contact" description="Contact Vande Digital Academy in Jodhpur to ask about courses, workshops, and campus visits." />
    <section className="page-hero page-hero-contact"><div className="container page-hero-inner"><span className="eyebrow">Connect with us</span><h1>Let's talk about <em>what you want to learn.</em></h1><p>Ask about a course, plan a campus visit, or get a little guidance on where to start.</p><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Contact</span></div></div></section>
    <section className="section contact-section"><div className="container contact-grid"><div className="contact-info"><SectionHeading eyebrow="We're in Jodhpur" title={<>A real place to <em>learn together.</em></>} text="Visit the academy or reach out to an advisor with your questions." /><div className="contact-detail-list"><a href={`tel:${contact.phoneLink}`} className="contact-detail"><span><Phone size={18} /></span><div><small>Call the academy</small><b>{contact.phone}</b></div></a><a href={`mailto:${contact.email}`} className="contact-detail"><span><Mail size={18} /></span><div><small>Email enquiries</small><b>{contact.email}</b></div></a><a href={contact.map} target="_blank" rel="noreferrer" className="contact-detail"><span><MapPin size={18} /></span><div><small>Academy address</small><b>{contact.address}</b></div></a><div className="contact-detail"><span><Clock3 size={18} /></span><div><small>Studio hours</small><b>{contact.hours}<br />Sunday · Closed</b></div></div></div><a href={contact.map} target="_blank" rel="noreferrer" className="text-link">Get directions <Navigation size={15} /></a><div className="contact-visit-note"><b>Planning to join an in-person program?</b><p>Contact the academy to arrange a visit and discuss current course options in person.</p></div></div><div className="contact-form-card"><span className="eyebrow">Send a query</span><h2>How can we help?</h2><p>Tell us a little about what you are looking for and an advisor will follow up.</p><LeadForm type="enquiry" /></div></div></section>
    <section className="contact-workshop"><div className="container contact-workshop-inner"><div><span className="eyebrow">Try before you choose</span><h2>Experience the academy in a <em>free workshop.</em></h2></div><Link to="/workshop" className="button button-gold">Reserve your seat <ArrowRight size={16} /></Link></div></section>
  </>
}
