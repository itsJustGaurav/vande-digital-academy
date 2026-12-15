import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, BadgeCheck, BriefcaseBusiness, Check, ChevronRight, Clapperboard, Compass, Laptop, MessageCircleMore, NotebookPen, UsersRound, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import './HomeHero.css'
import Accordion from '../components/Accordion.jsx'
import CourseCard from '../components/CourseCard.jsx'
import LeadForm from '../components/LeadForm.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import useCourses from '../hooks/useCourses.js'
import { academyMedia, faqs, studentWork } from '../data/siteData.js'

const MotionLink = motion.create(Link)

const features = [
  { icon: Wrench, title: 'Hands-on practice', copy: 'Build confidence by working through real creative and marketing tasks.' },
  { icon: NotebookPen, title: 'Real workflows', copy: 'Learn how briefs become plans, drafts, reviews, and finished work.' },
  { icon: MessageCircleMore, title: 'Mentor feedback', copy: 'Get direct review that helps you see what to improve and why.' },
  { icon: BriefcaseBusiness, title: 'Portfolio focus', copy: 'Create work you can discuss with a client, team, or future employer.' },
]

const steps = [
  ['01', 'Learn', 'Understand the idea, the brief, and the workflow behind it.'],
  ['02', 'Apply', 'Try it immediately with practical tasks and real tools.'],
  ['03', 'Get feedback', 'Review your decisions with a mentor and spot what can improve.'],
  ['04', 'Improve', 'Rework your draft and see the difference thoughtful edits make.'],
  ['05', 'Build your portfolio', 'Collect your work and explain the process behind each piece.'],
]

const filters = ['All programs', 'Video & Editing', 'Marketing & AI', 'Creative & AI']

const certificationPhotos = [
  {
    src: '/certifaications/DSC00779.JPG.jpeg',
    alt: 'Students celebrating a completed digital skills program with their certificates.',
  },
  {
    src: '/certifaications/DSC00781.JPG.jpeg',
    alt: 'A student receiving a certificate at the academy.',
  },
  {
    src: '/certifaications/DSC00787.JPG.jpeg',
    alt: 'A student celebrating a video editing program milestone.',
  },
  {
    src: '/certifaications/DSC00775.JPG.jpeg',
    alt: 'A student holding a certificate after completing a program.',
  },
]

export default function Home() {
  const { courses } = useCourses()
  const [filter, setFilter] = useState('All programs')
  const heroRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 1.055])
  const headlineY = useTransform(scrollYProgress, [0, 0.82], [0, -38])
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0])
  const visibleCourses = useMemo(() => filter === 'All programs' ? courses : courses.filter((course) => course.category === filter), [courses, filter])

  return <>
    <PageMeta
      title="Practical Digital Skill Training in Jodhpur"
      description="Learn digital skills through real projects, thoughtful mentor feedback, and hands-on practice at Vande Digital Academy in Jodhpur."
      image="/home-hero-students.jpg"
      imageAlt="Vande Digital Academy students and mentors together in the Jodhpur classroom"
    />
    <section className="hero-section home-hero" ref={heroRef}>
      <div className="home-hero-glow" aria-hidden="true" />
      <div className="container home-hero-frame">
        <div className="home-hero-copy">
          <motion.div
            className="home-hero-heading"
            style={prefersReducedMotion ? undefined : { y: headlineY, opacity: headlineOpacity }}
          >
            <motion.span
              className="eyebrow eyebrow-line"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.68, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            ><span /> Build skills for the work that is changing</motion.span>
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.76, delay: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            >Learn skills.<em>Build your future.</em></motion.h1>
          </motion.div>
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.68, delay: prefersReducedMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
          >Get industry-led training, live mentorship and portfolio support at Vande Digital Academy in Jodhpur.</motion.p>
          <motion.div
            className="hero-actions"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.68, delay: prefersReducedMotion ? 0 : 0.47, ease: [0.22, 1, 0.36, 1] }}
          >
            <MotionLink to="/courses" className="button button-gold home-hero-primary" whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}>Explore courses <ArrowRight size={17} /></MotionLink>
            <MotionLink to="/workshop" className="button button-light-outline home-hero-secondary" whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}>Join free workshop <ArrowUpRight size={16} /></MotionLink>
          </motion.div>
          <motion.p
            className="home-hero-reassurance"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.64, delay: prefersReducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
          ><BadgeCheck size={15} /> Free career counselling <span /> No hidden charges</motion.p>
        </div>

        <motion.figure
          className="home-hero-photo"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 1.05, delay: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          style={prefersReducedMotion ? undefined : { scale: visualScale }}
        >
          <motion.img
            src="/home-hero-students.jpg"
            alt="Students and mentors of Vande Digital Academy gathered in the Jodhpur classroom"
            fetchpriority="high"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.05, delay: prefersReducedMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          />
          <figcaption className="home-hero-photo-caption">Real learners. Real progress.</figcaption>
        </motion.figure>

        <div className="home-hero-stats" aria-label="Academy highlights">
          <div><strong>6+</strong><span>Career-ready programs</span></div>
          <div><strong>20+</strong><span>Real project briefs</span></div>
          <div><strong>100%</strong><span>Practical learning</span></div>
        </div>
      </div>
    </section>

    <section className="feature-band" id="learning"><div className="container feature-grid">{features.map(({ icon: Icon, title, copy }, index) => <Reveal className="feature-item" key={title} delay={index * 0.05}><span className="feature-icon"><Icon size={20} strokeWidth={1.7} /></span><div><h2>{title}</h2><p>{copy}</p></div></Reveal>)}</div></section>

    <section className="section section-courses" id="courses"><div className="container">
      <div className="section-topline"><SectionHeading eyebrow="Choose your next skill" title={<>Find the work you want <em>to learn.</em></>} text="Focused programs that make room for practice, feedback, and the work that comes after class." /><Link to="/courses" className="text-link text-link-long">View all courses <ArrowRight size={16} /></Link></div>
      <div className="filter-pills" role="group" aria-label="Filter courses by category">{filters.map((item) => <button key={item} className={filter === item ? 'selected' : ''} type="button" onClick={() => setFilter(item)}>{item}</button>)}</div>
      <div className="course-grid">{visibleCourses.map((course, index) => <CourseCard course={course} index={index} key={course.slug} />)}</div>
    </div></section>

    <section className="section skill-gap-section"><div className="container skill-gap-grid">
      <Reveal className="skill-photo"><img src={academyMedia.practice} alt="Students practicing on editing workstations in the academy" loading="lazy" /><div className="photo-label"><span>At the academy</span><b>Practice is part of the plan.</b></div></Reveal>
      <Reveal className="skill-gap-copy" delay={0.08}><span className="eyebrow">The skill gap</span><h2>Knowing the tools is a start.<em> Knowing what to do with them is the skill.</em></h2><p>Tutorials can show you where the buttons are. Real work asks you to understand a brief, make creative decisions, plan your steps, take feedback, and deliver a considered result.</p><ul className="check-list"><li><Check size={17} /> Learn the reason behind each decision</li><li><Check size={17} /> Practice with realistic briefs and workflows</li><li><Check size={17} /> Get feedback, revise, and build your confidence</li></ul><Link to="/learning-experience" className="text-link">See how learning works <ArrowRight size={16} /></Link></Reveal>
    </div></section>

    <section className="section method-section"><div className="container"><SectionHeading eyebrow="Our approach" title={<>A practical loop that helps <em>skills stick.</em></>} text="Move from a clear explanation to a finished piece of work, with feedback to guide each step." center /><div className="method-timeline">{steps.map(([number, title, copy], index) => <Reveal className="method-step" delay={index * 0.05} key={number}><span className="method-number">{number}</span><span className="method-pin" /><h3>{title}</h3><p>{copy}</p></Reveal>)}</div><div className="method-note"><span>Learn</span><ChevronRight /><span>Apply</span><ChevronRight /><span>Get feedback</span><ChevronRight /><span>Improve</span><ChevronRight /><b>Repeat</b></div></div></section>

    <section className="section work-section"><div className="container"><div className="section-topline"><SectionHeading eyebrow="Student work" title={<>Make something <em>worth showing.</em></>} text="See a few examples from the project showcase published by Vande Digital Academy." /><Link to="/student-work" className="text-link text-link-long">View all student work <ArrowRight size={16} /></Link></div><div className="work-grid">{studentWork.map((item, index) => <Reveal className={`work-card work-card-${index + 1}`} key={item.title} delay={index * 0.07}><Link to="/student-work" className="work-card-image"><img src={item.image} alt={item.alt} loading="lazy" /><span className="work-open"><ArrowUpRight size={18} /></span></Link><div className="work-card-meta"><span>{item.category}</span><h3>{item.title}</h3></div></Reveal>)}</div></div></section>

    <section className="section certification-section" aria-labelledby="certification-title">
      <div className="container certification-grid">
        <Reveal className="certification-copy">
          <span className="eyebrow">Student community</span>
          <h2 id="certification-title">A studio full of <em>creators.</em></h2>
          <p>Celebrate the people behind every project. Our students learn together, build practical skills, and mark each certification milestone as a community.</p>
          <Link to="/workshop" className="button button-gold">Join the next batch <ArrowRight size={17} /></Link>
        </Reveal>
        <div className="certification-gallery" aria-label="Students celebrating their certification milestones">
          {certificationPhotos.map((photo, index) => (
            <Reveal
              className={`certification-photo-wrap certification-photo-wrap-${index + 1}`}
              delay={index * 0.07}
              key={photo.src}
            >
              <figure className={`certification-photo certification-photo-${index + 1}`}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>Certificate moment</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="experience-band"><div className="container experience-grid"><div className="experience-images"><img className="experience-image-main" src={academyMedia.classroom} alt="The Vande Digital Academy classroom in Jodhpur" loading="lazy" /><img className="experience-image-small" src={academyMedia.mentor} alt="Mentor giving practical feedback during a session" loading="lazy" /><span className="experience-badge"><UsersRound size={18} /><span><b>Learn together</b><small>Practice. Share. Improve.</small></span></span></div><div className="experience-copy"><span className="eyebrow">A real learning space</span><h2>Bring your ideas into the room.<em> Build them together.</em></h2><p>Work at a workstation, compare approaches with other learners, and get feedback while you build. The Jodhpur studio is set up for practice, not just presentations.</p><ul className="experience-list"><li><Laptop size={18} /> Practical computer-based sessions</li><li><UsersRound size={18} /> Collaborative learning and review</li><li><Compass size={18} /> A clear path from brief to final output</li></ul><Link to="/learning-experience" className="button button-outline-dark">Explore the experience <ArrowRight size={16} /></Link></div></div></section>

    <section className="section workshop-section"><div className="container workshop-grid"><div className="workshop-copy"><span className="eyebrow">Start with a free workshop</span><h2>Take your first step toward a <em>digital career.</em></h2><p>Meet the academy, get a feel for practical learning, and see how digital skills connect to the work you want to do. The introductory session is free and takes about two hours.</p><div className="workshop-points"><span><Check size={16} /> In-person session in Jodhpur</span><span><Check size={16} /> No laptop needed for the introduction</span><span><Check size={16} /> Ask your questions directly</span></div><div className="workshop-call"><span className="call-icon"><Clapperboard size={18} /></span><span><b>Come curious. Leave with a clearer next step.</b><small>Weekly workshop batches · Registration required</small></span></div></div><div className="form-card"><div className="form-card-heading"><span className="eyebrow">Save your seat</span><h3>Join a free workshop</h3><p>Share a few details and an advisor will get in touch.</p></div><LeadForm type="workshop" compact /></div></div></section>

    <section className="section faq-section"><div className="container faq-grid"><SectionHeading eyebrow="Good to know" title={<>Questions before <em>you begin?</em></>} text="A few helpful details about courses, practice, and the workshop." /><Accordion items={faqs} /></div></section>

    <section className="final-cta"><div className="container final-cta-inner"><span className="eyebrow">Your next step starts here</span><h2>Ready to make your <em>first project?</em></h2><p>Explore a program, visit the Jodhpur center, or start with a free practical workshop.</p><div className="hero-actions"><Link to="/courses" className="button button-gold">Explore courses <ArrowRight size={17} /></Link><Link to="/contact" className="button button-light-outline">Talk to an advisor <ArrowUpRight size={16} /></Link></div><span className="cta-mark" aria-hidden="true">V</span></div></section>
  </>
}
