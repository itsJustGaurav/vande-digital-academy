import { ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { academyMedia, posts } from '../data/siteData.js'

const images = [academyMedia.hero, academyMedia.practice, academyMedia.classroom, academyMedia.group]

export default function Blog() {
  return <>
    <PageMeta title="Blog" description="Practical ideas from Vande Digital Academy about digital marketing, video editing, student projects, and building useful skills." />
    <section className="page-hero page-hero-blog"><div className="container page-hero-inner"><span className="eyebrow">Ideas to put into practice</span><h1>Notes from the <em>learning journey.</em></h1><p>Guides and perspectives on digital skills, practical work, and learning by doing.</p><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Blog</span></div></div></section>
    <section className="section blog-listing"><div className="container"><div className="section-topline"><SectionHeading eyebrow="From the academy" title={<>Read. Try. <em>Learn something new.</em></>} text="Browse recent articles published by Vande Digital Academy." /><span className="verified-note"><span /> Academy articles</span></div><div className="blog-grid">{posts.map((post, index) => <Reveal key={post.href} className="blog-card" delay={index * 0.05}><a className="blog-card-image" href={post.href} target="_blank" rel="noreferrer"><img src={images[index % images.length]} alt="" loading="lazy" /><span className="blog-category">{post.category}</span><span className="blog-arrow"><ArrowUpRight size={18} /></span></a><div className="blog-card-body"><div className="blog-meta"><span>{post.date}</span><span className="meta-divider" /><span>{post.author}</span><span className="meta-divider" /><span><Clock3 size={13} /> Read article</span></div><h2><a href={post.href} target="_blank" rel="noreferrer">{post.title}</a></h2><p>{post.excerpt}</p><a className="text-link" href={post.href} target="_blank" rel="noreferrer">Read on the academy site <ArrowRight size={15} /></a></div></Reveal>)}</div></div></section>
    <section className="blog-cta"><div className="container blog-cta-inner"><div><span className="eyebrow">Want to build your own skills?</span><h2>Put one useful idea <em>into practice.</em></h2></div><Link to="/courses" className="button button-gold">Explore courses <ArrowRight size={16} /></Link></div></section>
  </>
}
