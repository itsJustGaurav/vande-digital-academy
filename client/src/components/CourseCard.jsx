import { ArrowRight, Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CourseCard({ course, index = 0 }) {
  return (
    <article className="course-card">
      <Link to={`/courses/${course.slug}`} className="course-image-wrap" aria-label={`Explore ${course.title}`}>
        <img src={course.image} alt={course.imageAlt} loading={index < 2 ? 'eager' : 'lazy'} />
        <span className="course-tag">{course.eyebrow}</span>
        <span className="course-image-arrow" aria-hidden="true"><ArrowRight size={18} /></span>
      </Link>
      <div className="course-card-content">
        <span className="course-category">{course.category}</span>
        <h3><Link to={`/courses/${course.slug}`}>{course.title}</Link></h3>
        <p>{course.description}</p>
        <div className="course-meta"><span><Clock3 size={15} />{course.duration}</span><span><MapPin size={15} />{course.mode}</span></div>
        <Link to={`/courses/${course.slug}`} className="text-link">Explore course <ArrowRight size={15} /></Link>
      </div>
    </article>
  )
}
