import { ArrowRight, MoveUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { studentWork } from '../data/siteData.js'

export default function StudentWork() {
  return <>
    <PageMeta title="Student Work" description="Browse real student projects featured by Vande Digital Academy, including short-form video, motion graphics, and cinematic editing." />
    <section className="page-hero page-hero-work"><div className="container page-hero-inner"><span className="eyebrow">Made in the classroom</span><h1>Work built through <em>practice.</em></h1><p>Explore projects shared by Vande Digital Academy, made while students learn, try, revise, and grow.</p><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Student Work</span></div></div></section>
    <section className="section student-work-page"><div className="container"><div className="section-topline"><SectionHeading eyebrow="Student showcase" title={<>A small look at <em>what students make.</em></>} text="These are the projects currently featured in the academy's student showcase." /><span className="verified-note"><span /> Featured by the academy</span></div><div className="student-work-grid">{studentWork.map((item, index) => <Reveal key={item.title} delay={index * 0.06} className={`student-project student-project-${index + 1}`}><div className="student-project-image"><img src={item.image} alt={item.alt} loading="lazy" /><span className="project-index">0{index + 1}</span><span className="project-zoom"><MoveUpRight size={17} /></span></div><div className="student-project-info"><span>{item.category}</span><h2>{item.title}</h2><p>Student project featured in the Vande Digital Academy showcase.</p></div></Reveal>)}</div><div className="showcase-note"><span className="note-icon"><MoveUpRight size={18} /></span><p>More student work can be added here as new projects are approved for the public showcase.</p></div></div></section>
    <section className="catalog-cta"><div className="container catalog-cta-inner"><div><span className="eyebrow">Start making your own</span><h2>Turn your practice into <em>something you can show.</em></h2><p>Explore a course and learn how the project workflow works.</p></div><Link to="/courses" className="button button-gold">Explore courses <ArrowRight size={16} /></Link></div></section>
  </>
}
