import { ArrowRight, Check, ClipboardCheck, Laptop, MessageSquareText, RotateCcw, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { academyMedia } from '../data/siteData.js'

const day = [
  { number: '01', title: 'Concept', text: 'A focused explanation of the idea and why it matters.', icon: ClipboardCheck },
  { number: '02', title: 'Demonstration', text: 'Watch a mentor walk through a useful workflow.', icon: Laptop },
  { number: '03', title: 'Practice', text: 'Apply the idea on your own workstation and make a first draft.', icon: RotateCcw },
  { number: '04', title: 'Review', text: 'Get direct feedback on your decisions and execution.', icon: MessageSquareText },
  { number: '05', title: 'Improve', text: 'Make the edits and strengthen your finished work.', icon: Check },
]

export default function LearningExperience() {
  return <>
    <PageMeta title="Learning Experience" description="See how practical, mentor-guided learning works at Vande Digital Academy's Jodhpur studio." />
    <section className="page-hero page-hero-experience"><div className="container page-hero-inner"><span className="eyebrow">The learning experience</span><h1>Learning should feel like <em>making progress.</em></h1><p>Step into a practical studio, work with real tools, and get thoughtful input while you learn.</p><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Learning Experience</span></div></div></section>
    <section className="section experience-intro"><div className="container experience-intro-grid"><div className="experience-intro-copy"><span className="eyebrow">Inside the Jodhpur studio</span><h2>From the first idea to the <em>final export.</em></h2><p>Vande Digital Academy is built around active practice. Sessions blend clear teaching, individual work, mentor interaction, and time to improve your draft.</p><div className="experience-pill-list"><span><Laptop size={16} /> Workstation practice</span><span><UsersRound size={16} /> Peer learning</span><span><MessageSquareText size={16} /> Mentor critique</span></div><Link to="/workshop" className="button button-gold">Visit a free workshop <ArrowRight size={16} /></Link></div><div className="experience-mosaic"><img className="mosaic-main" src={academyMedia.classroom} alt="Academy classroom space in Jodhpur" loading="lazy" /><img className="mosaic-secondary" src={academyMedia.group} alt="Students collaborating during a practical session" loading="lazy" /><img className="mosaic-small" src={academyMedia.mentor} alt="Mentor supporting a student in the lab" loading="lazy" /><span className="mosaic-label">Practical sessions · Jodhpur</span></div></div></section>
    <section className="section daily-rhythm"><div className="container"><SectionHeading eyebrow="A typical learning day" title={<>A steady rhythm of <em>learning and doing.</em></>} text="The steps are simple: understand, try, review, and make the work better." center /><div className="daily-cards">{day.map(({ number, title, text, icon: Icon }, index) => <Reveal className="daily-card" key={number} delay={index * 0.05}><span className="daily-number">{number}</span><span className="daily-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
    <section className="section studio-section"><div className="container studio-grid"><div className="studio-image"><img src={academyMedia.campus} alt="Vande Digital Academy campus interior in Jodhpur" loading="lazy" /><div className="studio-image-label"><MapLabel />24, Pal Link Rd · Jodhpur</div></div><div className="studio-copy"><span className="eyebrow">Your local learning space</span><h2>Build digital skills <em>close to home.</em></h2><p>Learn in a collaborative classroom with practical workstations and direct mentor interaction. Come by for a workshop or talk through course options in person.</p><ul className="check-list"><li><Check size={17} /> Hands-on classroom practice</li><li><Check size={17} /> A supportive, collaborative environment</li><li><Check size={17} /> Direct feedback as you build</li></ul><Link to="/contact" className="text-link">Plan a campus visit <ArrowRight size={16} /></Link></div></div></section>
    <section className="final-cta"><div className="container final-cta-inner"><span className="eyebrow">See it for yourself</span><h2>Start with a <em>free workshop.</em></h2><p>Experience the teaching style before deciding on a longer program.</p><Link to="/workshop" className="button button-gold">Reserve a seat <ArrowRight size={17} /></Link><span className="cta-mark" aria-hidden="true">V</span></div></section>
  </>
}

function MapLabel() {
  return <span className="map-label-pin"><MapPinIcon /></span>
}

function MapPinIcon() {
  return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
}
