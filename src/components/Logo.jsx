import { Link } from 'react-router-dom'
import { SITE } from '../config/site'

/** Official Creatif logo. Never recolour or redraw it. */
export default function Logo({ className = '', height = 44, src = SITE.logo }) {
  return (
    <Link
      to="/"
      className={`logo ${className}`}
      aria-label="Creatif Digital Solutions, home"
      style={{ '--logo-height': `${height}px` }}
    >
      <span className="logo__crop">
        <img src={src} alt="Creatif Software Solutions" />
      </span>
    </Link>
  )
}
