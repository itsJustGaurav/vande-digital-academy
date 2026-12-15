export default function SectionHeading({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`section-heading${center ? ' is-centered' : ''}${light ? ' is-light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}
