import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import Brand from './Brand.jsx'
import { contact, courses, navLinks } from '../data/siteData.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-col"><Brand light /><p>Practical digital skill training built around doing the work, receiving feedback, and improving with every project.</p><a className="footer-linkedin" href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> Follow Vande Digital <ArrowUpRight size={14} /></a></div>
        <div className="footer-column"><h3>Explore</h3>{navLinks.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
        <div className="footer-column"><h3>Programs</h3>{courses.map((course) => <Link key={course.slug} to={`/courses/${course.slug}`}>{course.title}</Link>)}</div>
        <div className="footer-column footer-contact"><h3>Visit the academy</h3><a href={`tel:${contact.phoneLink}`}><Phone size={15} />{contact.phone}</a><a href={`mailto:${contact.email}`}><Mail size={15} />{contact.email}</a><a href={contact.map} target="_blank" rel="noreferrer"><MapPin size={15} />Jodhpur, Rajasthan</a><p>{contact.hours}</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Vande Digital Academy</span><span>Learning by doing, in Jodhpur.</span><div><a href="mailto:contact@vandedigital.com">Privacy enquiries</a></div></div>
    </footer>
  )
}
