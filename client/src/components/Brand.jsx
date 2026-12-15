import { Link } from 'react-router-dom'

export default function Brand({ light = false }) {
  return (
    <Link
      to="/"
      className={`brand${light ? ' brand-light' : ''}`}
      aria-label="Vande Digital Academy home"
    >
      <img
        className="brand-logo"
        src="/vande-digital-logo-wide.jpeg"
        alt=""
        width="124"
        height="100"
        draggable="false"
      />
    </Link>
  )
}
