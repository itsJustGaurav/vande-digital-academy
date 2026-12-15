import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BadgeCheck, Check, Clock3, MapPin, MessageCircle, Sparkles } from 'lucide-react'
import PageMeta from '../components/PageMeta.jsx'
import LeadForm from '../components/LeadForm.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Accordion from '../components/Accordion.jsx'
import useCourses from '../hooks/useCourses.js'
import NotFound from './NotFound.jsx'
import { organizationSchema } from '../data/seo.js'

export default function CourseDetail() {
  const { slug } = useParams()
  const { courses } = useCourses()
  const course = courses.find((item) => item.slug === slug)
  if (!course) return <NotFound />
  const courseFaqs = [
    { question: `Who can join ${course.title}?`, answer: 'The programs are designed to start from the fundamentals. If you are unsure whether this course fits your goals, share your background in the enquiry form and an advisor can guide you.' },
    { question: 'How is the learning structured?', answer: 'Sessions combine short explanations with hands-on practice, mentor feedback, and opportunities to refine your work.' },
    { question: 'What happens after I enquire?', answer: 'An academy advisor can share the current batch schedule, course details, and admission steps with you.' },
  ]

  return <>
    <PageMeta
      title={course.title}
      description={course.description}
      image={course.image}
      imageAlt={course.imageAlt}
      structuredData={{
        '@type': 'Course',
        name: course.title,
        description: course.description,
        provider: {
          '@type': organizationSchema['@type'],
          name: organizationSchema.name,
          url: organizationSchema.url,
        },
      }}
    />
    <section className="course-detail-hero"><div className="course-detail-image"><img src={course.image} alt={course.imageAlt} /><span className="detail-image-overlay" /></div><div className="container course-detail-hero-content"><div className="breadcrumb breadcrumb-light"><Link to="/">Home</Link><span>/</span><Link to="/courses">Courses</Link><span>/</span><span>{course.title}</span></div><span className="eyebrow">{course.eyebrow} · {course.category}</span><h1>{course.title}<em>Learn through the work.</em></h1><p>{course.description}</p><div className="course-detail-meta"><span><Clock3 size={17} />{course.duration}</span><span><MapPin size={17} />{course.mode}</span><span><BadgeCheck size={17} />Practical learning</span></div><div className="hero-actions"><a className="button button-gold" href="#enquire">Ask about this course <ArrowRight size={17} /></a><Link to="/workshop" className="button button-light-outline">Try a free workshop</Link></div></div></section>
    <section className="section course-detail-body"><div className="container course-detail-grid"><div className="course-main-content">
      <Reveal><SectionHeading eyebrow="About this program" title={<>Learn by doing, <em>one project at a time.</em></>} text={course.intro} /></Reveal>
      <div className="learning-outcomes"><h2>What you'll build the ability to do</h2><div className="outcome-grid">{course.outcomes.map((outcome) => <div className="outcome-item" key={outcome}><span><Check size={16} /></span><p>{outcome}</p></div>)}</div></div>
      <div className="curriculum-block"><div className="curriculum-heading"><div><span className="eyebrow">Program themes</span><h2>Work through the building blocks.</h2></div><span className="curriculum-duration"><Clock3 size={16} />{course.duration}</span></div><div className="curriculum-list">{course.curriculum.map((item, index) => <div className="curriculum-row" key={item}><span>{String(index + 1).padStart(2, '0')}</span><b>{item}</b><Sparkles size={15} /></div>)}</div><p className="curriculum-note">Ask an advisor for the current batch schedule and detailed session plan.</p></div>
      <div className="project-list-block"><span className="eyebrow">Practice and portfolio</span><h2>Put the learning into <em>real work.</em></h2><div className="project-chips">{course.projects.map((project) => <span key={project}><Check size={14} />{project}</span>)}</div></div>
      <div className="tools-block"><span className="eyebrow">Tools in the workflow</span><h2>Get hands-on with <em>industry tools.</em></h2><div className="tool-chips">{course.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
      <div className="course-faq-block"><SectionHeading eyebrow="Course questions" title="A few things to know" /><Accordion items={courseFaqs} /></div>
    </div><aside className="course-sidebar" id="enquire"><div className="course-enquiry-card"><span className="eyebrow">Start a conversation</span><h2>Ask about <em>this course.</em></h2><p>Get the latest batch details, schedule, and admission information from an academy advisor.</p><div className="sidebar-facts"><span><Clock3 size={16} />{course.duration}</span><span><MapPin size={16} />{course.mode}</span></div><LeadForm type="enquiry" compact defaultCourse={course.title} /><a className="sidebar-phone" href="tel:+917976653204"><MessageCircle size={16} /> Prefer a call? Speak with the academy</a></div><Link to="/courses" className="back-courses"><ArrowLeft size={15} /> Browse all programs</Link></aside></div></section>
    <section className="detail-bottom-cta"><div className="container detail-bottom-inner"><div><span className="eyebrow">Not ready to choose?</span><h2>Experience the learning <em>before you decide.</em></h2></div><Link to="/workshop" className="button button-gold">Join a free workshop <ArrowRight size={16} /></Link></div></section>
  </>
}
