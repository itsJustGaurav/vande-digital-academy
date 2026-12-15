import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'

export default function NotFound() {
  return <><PageMeta title="Page not found" description="The page you were looking for could not be found." noIndex /><section className="not-found"><div className="not-found-mark">404</div><span className="eyebrow">This page isn't here</span><h1>Let's find your <em>next step.</em></h1><p>The link may have changed. Head back to the homepage or explore the current programs.</p><div className="hero-actions"><Link to="/" className="button button-gold"><ArrowLeft size={16} /> Back home</Link><Link to="/courses" className="button button-outline-dark">Explore courses <ArrowRight size={16} /></Link></div></section></>
}
