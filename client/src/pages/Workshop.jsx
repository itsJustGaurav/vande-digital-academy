import { ArrowRight, Check, Clock3, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import LeadForm from '../components/LeadForm.jsx'
import PageMeta from '../components/PageMeta.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { academyMedia } from '../data/siteData.js'

const points = ['Get introduced to practical digital workflows', 'See how hands-on sessions and mentor review work', 'Ask questions about courses and career paths', 'No laptop needed for the introductory session']

export default function Workshop() {
  return <>
    <PageMeta title="Free Workshop Registration" description="Register for a free two-hour introductory workshop at Vande Digital Academy in Jodhpur." />
    <section className="workshop-page-hero"><div className="container workshop-page-hero-grid"><div><span className="eyebrow">A free practical introduction</span><h1>Experience our learning process.<em> Before you commit.</em></h1><p>Come to the Jodhpur studio, see how practical sessions work, and discover which digital skills you might want to build.</p><div className="workshop-fact-row"><span><Clock3 size={16} /> About 2 hours</span><span><MapPin size={16} /> In person · Jodhpur</span><span><Sparkles size={16} /> Free to attend</span></div></div><div className="workshop-page-image"><img src={academyMedia.classroom} alt="The academy classroom where practical workshops take place" fetchpriority="high" /><span>Start with an introduction.</span></div></div></section>
    <section className="section workshop-registration"><div className="container workshop-registration-grid"><div className="workshop-what"><SectionHeading eyebrow="What to expect" title={<>A simple first step toward <em>learning by doing.</em></>} text="Use the session to meet the team, see the learning environment, and understand how practical digital training works." /><div className="workshop-check-list">{points.map((point) => <div key={point}><span><Check size={15} /></span><p>{point}</p></div>)}</div><div className="workshop-experience-image"><img src={academyMedia.group} alt="Students learning together at Vande Digital Academy" loading="lazy" /><div><b>Come curious.</b><span>We'll help you find a place to start.</span></div></div></div><div className="form-card workshop-form-card" id="register"><div className="form-card-heading"><span className="eyebrow">Workshop registration</span><h2>Reserve your seat</h2><p>Share your details and the academy will contact you to confirm the next available session.</p></div><LeadForm type="workshop" /></div></div></section>
    <section className="workshop-bottom"><div className="container workshop-bottom-inner"><p>Would you rather speak with someone first?</p><a href="tel:+917976653204" className="text-link">Call +91 79766 53204 <ArrowRight size={15} /></a><span>·</span><Link to="/contact" className="text-link">Contact the academy <ArrowRight size={15} /></Link></div></section>
  </>
}
