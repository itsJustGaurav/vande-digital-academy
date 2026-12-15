import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import useCourses from '../hooks/useCourses.js'

const categories = ['All courses', 'Video & Editing', 'Marketing & AI', 'Creative & AI']

export default function Courses() {
  const { courses, loading } = useCourses()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All courses')
  const visibleCourses = useMemo(() => courses.filter((course) => {
    const matchesCategory = category === 'All courses' || course.category === category
    const matchesQuery = `${course.title} ${course.category} ${course.description}`.toLowerCase().includes(query.toLowerCase().trim())
    return matchesCategory && matchesQuery
  }), [courses, category, query])

  return <>
    <PageMeta title="Courses" description="Explore practical video editing, digital marketing, performance marketing, and AI content programs at Vande Digital Academy." />
    <section className="page-hero page-hero-courses"><div className="container page-hero-inner"><span className="eyebrow">Programs at Vande</span><h1>Choose a skill.<em> Put it to work.</em></h1><p>Practice-focused training for digital creators and marketers, built around projects and feedback.</p><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Courses</span></div></div></section>
    <section className="section course-catalog"><div className="container">
      <div className="catalog-top"><SectionHeading eyebrow="Find your starting point" title="Explore the programs" text="Compare the focus, time commitment, and format of each course." /><label className="search-box"><Search size={18} /><span className="sr-only">Search courses</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search programs or skills" /></label></div>
      <div className="catalog-controls"><div className="filter-pills" role="group" aria-label="Filter courses by category">{categories.map((item) => <button key={item} type="button" className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="result-count"><SlidersHorizontal size={15} /> {visibleCourses.length} {visibleCourses.length === 1 ? 'program' : 'programs'}</span></div>
      {loading && <p className="catalog-status" aria-live="polite">Loading the latest course information…</p>}
      {visibleCourses.length ? <div className="course-grid">{visibleCourses.map((course, index) => <Reveal key={course.slug} delay={index * 0.04}><CourseCard course={course} index={index} /></Reveal>)}</div> : <div className="empty-state"><Search size={26} /><h2>No programs match that search.</h2><p>Try a broader skill or clear the selected category.</p><button className="text-link" type="button" onClick={() => { setQuery(''); setCategory('All courses') }}>Clear filters <ArrowRight size={15} /></button></div>}
    </div></section>
    <section className="catalog-cta"><div className="container catalog-cta-inner"><div><span className="eyebrow">Need a little guidance?</span><h2>Find the right first step <em>with an advisor.</em></h2><p>Tell us what you want to learn and we can help you compare the available programs.</p></div><Link to="/contact" className="button button-gold">Talk to an advisor <ArrowRight size={16} /></Link></div></section>
  </>
}
